-- =====================================================================
-- ACADEMIA SMARTER · Fix de recursión infinita en RLS
-- =====================================================================
-- Síntoma:
--   "infinite recursion detected in policy for relation \"inscripciones\""
--   al hacer SELECT sobre usuarios, cursos, inscripciones o materiales.
--
-- Causa:
--   Las policies originales de docente / alumno tenían subqueries
--   inline que consultaban otras tablas con RLS. Esas tablas a su
--   vez tenían policies con subqueries de vuelta. Postgres no puede
--   resolver el plan de ejecución y aborta con recursión.
--
--   usuarios.docente policy → consulta inscripciones (RLS) → consulta
--   cursos (RLS) → consulta inscripciones (RLS) → ciclo.
--
-- Fix:
--   Encapsulamos las verificaciones cross-table en funciones
--   security definer. Estas funciones se ejecutan con los privilegios
--   del owner (postgres) y bypasean RLS, rompiendo el ciclo.
--   Las policies pasan a llamar estas funciones en vez de tener
--   subqueries inline.
-- =====================================================================

-- ---------- Funciones helper security definer ----------

-- ¿El alumno está inscrito en algún curso del docente?
create or replace function public.is_alumno_de_docente(p_alumno uuid, p_docente uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from inscripciones i
    join cursos c on c.id = i.curso_id
    where i.alumno_id = p_alumno
      and c.docente_id = p_docente
  )
$$;

-- ¿El curso es dictado por el docente?
create or replace function public.is_curso_de_docente(p_curso uuid, p_docente uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from cursos
    where id = p_curso and docente_id = p_docente
  )
$$;

-- ¿El alumno está inscrito en este curso?
create or replace function public.is_alumno_en_curso(p_alumno uuid, p_curso uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from inscripciones
    where alumno_id = p_alumno and curso_id = p_curso
  )
$$;

-- ¿La clase pertenece a un curso del docente?
create or replace function public.is_clase_de_docente(p_clase uuid, p_docente uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from clases cl
    join cursos c on c.id = cl.curso_id
    where cl.id = p_clase and c.docente_id = p_docente
  )
$$;

-- =====================================================================
-- USUARIOS
-- =====================================================================
drop policy if exists "usuarios_docente_lee_sus_alumnos" on usuarios;
create policy "usuarios_docente_lee_sus_alumnos" on usuarios
  for select using (
    is_docente() and is_alumno_de_docente(id, auth.uid())
  );

-- =====================================================================
-- INSCRIPCIONES
-- =====================================================================
drop policy if exists "inscripciones_docente_select" on inscripciones;
create policy "inscripciones_docente_select" on inscripciones
  for select using (
    is_docente() and is_curso_de_docente(curso_id, auth.uid())
  );

-- =====================================================================
-- CURSOS
-- =====================================================================
drop policy if exists "cursos_inscrito_o_docente" on cursos;
create policy "cursos_inscrito_o_docente" on cursos
  for select using (
    is_staff()
    or docente_id = auth.uid()
    or is_alumno_en_curso(auth.uid(), id)
  );

-- =====================================================================
-- CLASES
-- =====================================================================
drop policy if exists "clases_visible" on clases;
create policy "clases_visible" on clases
  for select using (
    is_staff()
    or is_curso_de_docente(curso_id, auth.uid())
    or is_alumno_en_curso(auth.uid(), curso_id)
  );

drop policy if exists "clases_docente_write" on clases;
create policy "clases_docente_write" on clases
  for insert with check (
    is_staff() or is_curso_de_docente(curso_id, auth.uid())
  );

drop policy if exists "clases_docente_update" on clases;
create policy "clases_docente_update" on clases
  for update using (
    is_staff() or is_curso_de_docente(curso_id, auth.uid())
  );

-- =====================================================================
-- ASISTENCIAS
-- =====================================================================
drop policy if exists "asistencias_docente_select" on asistencias;
create policy "asistencias_docente_select" on asistencias
  for select using (
    is_docente() and is_clase_de_docente(clase_id, auth.uid())
  );

drop policy if exists "asistencias_docente_write" on asistencias;
create policy "asistencias_docente_write" on asistencias
  for all using (
    is_staff() or is_clase_de_docente(clase_id, auth.uid())
  );

-- =====================================================================
-- MATERIALES (de curso)
-- =====================================================================
drop policy if exists "materiales_alumno_virtual_select" on materiales;
create policy "materiales_alumno_virtual_select" on materiales
  for select using (
    is_staff()
    or (current_user_role() = 'alumno_virtual'
        and is_alumno_en_curso(auth.uid(), curso_id))
    or (is_docente() and is_curso_de_docente(curso_id, auth.uid()))
  );

drop policy if exists "materiales_docente_write" on materiales;
create policy "materiales_docente_write" on materiales
  for all using (
    is_staff()
    or (is_docente() and is_curso_de_docente(curso_id, auth.uid()))
  );

-- =====================================================================
-- AUTOEVALUACIONES
-- =====================================================================
drop policy if exists "autoeval_docente_select" on autoevaluaciones;
create policy "autoeval_docente_select" on autoevaluaciones
  for select using (
    is_docente() and is_clase_de_docente(clase_id, auth.uid())
  );

-- =====================================================================
-- MONEDAS SMARTER
-- =====================================================================
drop policy if exists "monedas_docente_select" on monedas_movimientos;
create policy "monedas_docente_select" on monedas_movimientos
  for select using (
    is_docente() and is_alumno_de_docente(alumno_id, auth.uid())
  );

drop policy if exists "monedas_docente_insert" on monedas_movimientos;
create policy "monedas_docente_insert" on monedas_movimientos
  for insert with check (
    is_staff()
    or (is_docente() and is_alumno_de_docente(alumno_id, auth.uid()))
  );
