-- =====================================================================
-- ACADEMIA SMARTER · Row Level Security
-- =====================================================================
-- Reglas generales:
--  * Admin y coordinador tienen acceso total.
--  * Docente ve sus cursos, sus clases, sus alumnos, y los datos
--    académicos de esos alumnos. Puede escribir asistencia,
--    materiales, monedas y recomendaciones para sus alumnos.
--  * Alumno virtual ve todo lo suyo (cursos inscritos, materiales,
--    horario, autoevaluación, banco, mensajes, recomendaciones).
--  * Alumno presencial ve solo: su perfil, sus asistencias,
--    sus recomendaciones semanales. (Nada de banco, cursos virtuales,
--    materiales, mensajes — la UI ya lo filtra, RLS lo refuerza.)
-- =====================================================================

-- ---------- Helper: obtener el rol del usuario actual ----------
create or replace function current_user_role()
returns user_role
language sql
security definer
stable
as $$
  select role from usuarios where id = auth.uid()
$$;

-- Otra helper: ¿es admin o coordinador?
create or replace function is_staff()
returns boolean
language sql
security definer
stable
as $$
  select coalesce(
    (select role in ('admin', 'coordinador') from usuarios where id = auth.uid()),
    false
  )
$$;

create or replace function is_docente()
returns boolean
language sql
security definer
stable
as $$
  select coalesce(
    (select role = 'docente' from usuarios where id = auth.uid()),
    false
  )
$$;

-- ---------- Activar RLS en todas las tablas ----------
alter table usuarios                   enable row level security;
alter table apoderados                 enable row level security;
alter table programas                  enable row level security;
alter table cursos                     enable row level security;
alter table inscripciones              enable row level security;
alter table clases                     enable row level security;
alter table asistencias                enable row level security;
alter table materiales                 enable row level security;
alter table autoevaluaciones           enable row level security;
alter table monedas_movimientos        enable row level security;
alter table recomendaciones_semanales  enable row level security;
alter table mensajes                   enable row level security;
alter table consultas_inscripcion      enable row level security;
alter table materiales_publicos        enable row level security;
alter table testimonios                enable row level security;
alter table canje_items                enable row level security;
alter table canjes_realizados          enable row level security;

-- =====================================================================
-- USUARIOS
-- =====================================================================
create policy "usuarios_self_select" on usuarios
  for select using (id = auth.uid() or is_staff());

create policy "usuarios_self_update" on usuarios
  for update using (id = auth.uid() or is_staff());

create policy "usuarios_staff_insert" on usuarios
  for insert with check (is_staff());

create policy "usuarios_docente_lee_sus_alumnos" on usuarios
  for select using (
    is_docente()
    and id in (
      select i.alumno_id
      from inscripciones i
      join cursos c on c.id = i.curso_id
      where c.docente_id = auth.uid()
    )
  );

-- =====================================================================
-- APODERADOS
-- =====================================================================
create policy "apoderados_alumno_select" on apoderados
  for select using (alumno_id = auth.uid() or is_staff());

create policy "apoderados_staff_all" on apoderados
  for all using (is_staff()) with check (is_staff());

-- =====================================================================
-- PROGRAMAS · públicos lectura, staff escribe
-- =====================================================================
create policy "programas_public_read" on programas
  for select using (activo or is_staff());

create policy "programas_staff_write" on programas
  for all using (is_staff()) with check (is_staff());

-- =====================================================================
-- CURSOS · alumno ve los suyos, docente los que dicta, staff todos
-- =====================================================================
create policy "cursos_inscrito_o_docente" on cursos
  for select using (
    is_staff()
    or docente_id = auth.uid()
    or id in (select curso_id from inscripciones where alumno_id = auth.uid())
  );

create policy "cursos_staff_write" on cursos
  for all using (is_staff()) with check (is_staff());

-- =====================================================================
-- INSCRIPCIONES
-- =====================================================================
create policy "inscripciones_alumno_select" on inscripciones
  for select using (alumno_id = auth.uid() or is_staff());

create policy "inscripciones_docente_select" on inscripciones
  for select using (
    is_docente() and
    curso_id in (select id from cursos where docente_id = auth.uid())
  );

create policy "inscripciones_staff_write" on inscripciones
  for all using (is_staff()) with check (is_staff());

-- =====================================================================
-- CLASES
-- =====================================================================
create policy "clases_visible" on clases
  for select using (
    is_staff()
    or curso_id in (select id from cursos where docente_id = auth.uid())
    or curso_id in (select curso_id from inscripciones where alumno_id = auth.uid())
  );

create policy "clases_docente_write" on clases
  for insert with check (
    is_staff()
    or curso_id in (select id from cursos where docente_id = auth.uid())
  );

create policy "clases_docente_update" on clases
  for update using (
    is_staff()
    or curso_id in (select id from cursos where docente_id = auth.uid())
  );

-- =====================================================================
-- ASISTENCIAS · alumno ve la suya, docente las de sus clases
-- =====================================================================
create policy "asistencias_alumno_select" on asistencias
  for select using (alumno_id = auth.uid() or is_staff());

create policy "asistencias_docente_select" on asistencias
  for select using (
    is_docente()
    and clase_id in (
      select cl.id from clases cl
      join cursos c on c.id = cl.curso_id
      where c.docente_id = auth.uid()
    )
  );

create policy "asistencias_docente_write" on asistencias
  for all using (
    is_staff()
    or (is_docente() and clase_id in (
      select cl.id from clases cl
      join cursos c on c.id = cl.curso_id
      where c.docente_id = auth.uid()
    ))
  );

-- =====================================================================
-- MATERIALES · alumno virtual ve los de sus cursos. Alumno presencial NO.
-- =====================================================================
create policy "materiales_alumno_virtual_select" on materiales
  for select using (
    is_staff()
    or (current_user_role() = 'alumno_virtual'
        and curso_id in (select curso_id from inscripciones where alumno_id = auth.uid()))
    or (is_docente() and curso_id in (select id from cursos where docente_id = auth.uid()))
  );

create policy "materiales_docente_write" on materiales
  for all using (
    is_staff()
    or (is_docente() and curso_id in (select id from cursos where docente_id = auth.uid()))
  );

-- =====================================================================
-- AUTOEVALUACIÓN · solo virtual la usa; alumno escribe la suya
-- =====================================================================
create policy "autoeval_alumno_self" on autoevaluaciones
  for all using (alumno_id = auth.uid() or is_staff())
  with check (alumno_id = auth.uid() or is_staff());

create policy "autoeval_docente_select" on autoevaluaciones
  for select using (
    is_docente()
    and clase_id in (
      select cl.id from clases cl
      join cursos c on c.id = cl.curso_id
      where c.docente_id = auth.uid()
    )
  );

-- =====================================================================
-- MONEDAS · alumno ve las suyas; docente asigna a sus alumnos
-- =====================================================================
create policy "monedas_alumno_select" on monedas_movimientos
  for select using (alumno_id = auth.uid() or is_staff());

create policy "monedas_docente_select" on monedas_movimientos
  for select using (
    is_docente()
    and alumno_id in (
      select i.alumno_id from inscripciones i
      join cursos c on c.id = i.curso_id
      where c.docente_id = auth.uid()
    )
  );

create policy "monedas_docente_insert" on monedas_movimientos
  for insert with check (
    is_staff()
    or (is_docente() and alumno_id in (
      select i.alumno_id from inscripciones i
      join cursos c on c.id = i.curso_id
      where c.docente_id = auth.uid()
    ))
  );

-- =====================================================================
-- RECOMENDACIONES · todos los alumnos las leen (virtual y presencial)
-- =====================================================================
create policy "recom_alumno_select" on recomendaciones_semanales
  for select using (alumno_id = auth.uid() or is_staff());

create policy "recom_docente_select" on recomendaciones_semanales
  for select using (docente_id = auth.uid());

create policy "recom_docente_write" on recomendaciones_semanales
  for all using (docente_id = auth.uid() or is_staff())
  with check (docente_id = auth.uid() or is_staff());

-- =====================================================================
-- MENSAJES · solo virtual y staff
-- =====================================================================
create policy "mensajes_participante_select" on mensajes
  for select using (
    sender_id = auth.uid() or receiver_id = auth.uid() or is_staff()
  );

create policy "mensajes_send" on mensajes
  for insert with check (
    sender_id = auth.uid()
    and current_user_role() in ('alumno_virtual', 'docente', 'coordinador', 'admin')
  );

create policy "mensajes_marcar_leido" on mensajes
  for update using (receiver_id = auth.uid())
  with check (receiver_id = auth.uid());

-- =====================================================================
-- CONSULTAS DE INSCRIPCIÓN · cualquiera puede insertar; staff lee
-- =====================================================================
create policy "consultas_anyone_insert" on consultas_inscripcion
  for insert with check (true);

create policy "consultas_staff_select" on consultas_inscripcion
  for select using (is_staff());

create policy "consultas_staff_update" on consultas_inscripcion
  for update using (is_staff());

-- =====================================================================
-- CONTENIDO PÚBLICO · todos leen lo activo, staff escribe
-- =====================================================================
create policy "matpub_public_read" on materiales_publicos
  for select using (activo or is_staff());
create policy "matpub_staff_write" on materiales_publicos
  for all using (is_staff()) with check (is_staff());

create policy "testimonios_public_read" on testimonios
  for select using (activo or is_staff());
create policy "testimonios_staff_write" on testimonios
  for all using (is_staff()) with check (is_staff());

-- =====================================================================
-- CANJES · catálogo público para alumnos virtuales; canjes propios
-- =====================================================================
create policy "canje_items_lee_alumnos_virtual" on canje_items
  for select using (
    activo
    and (current_user_role() = 'alumno_virtual' or is_staff())
  );
create policy "canje_items_staff_write" on canje_items
  for all using (is_staff()) with check (is_staff());

create policy "canjes_alumno_self" on canjes_realizados
  for select using (alumno_id = auth.uid() or is_staff());
create policy "canjes_alumno_insert" on canjes_realizados
  for insert with check (alumno_id = auth.uid() and current_user_role() = 'alumno_virtual');
create policy "canjes_staff_update" on canjes_realizados
  for update using (is_staff());
