-- =====================================================================
-- ACADEMIA SMARTER · Schema inicial
-- =====================================================================
-- Convenciones:
--  * Toda tabla pública lleva id uuid pk, created_at, updated_at.
--  * Las referencias a usuarios apuntan a public.usuarios (perfil),
--    que a su vez tiene fk 1-1 con auth.users.
--  * Los timestamps usan timestamptz para ser correctos a futuro.
--  * Las enumeraciones críticas se definen como tipos para que el
--    esquema fuerce los valores válidos a nivel de BD.
-- =====================================================================

create extension if not exists "uuid-ossp";

-- ---------- Tipos enumerados ----------
create type user_role as enum (
  'alumno_virtual',
  'alumno_presencial',
  'docente',
  'coordinador',
  'admin'
);

create type clase_estado as enum ('programada', 'en_vivo', 'terminada', 'cancelada');
create type asistencia_estado as enum ('presente', 'tarde', 'falta', 'justificada');
create type material_tipo as enum ('pdf', 'video', 'link', 'imagen');
create type moneda_tipo as enum ('circulo', 'triangulo', 'cuadrado', 'jefe');
create type modalidad as enum ('virtual', 'presencial', 'ambas');

-- ---------- Trigger genérico de updated_at ----------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ===================================================================
-- USUARIOS · Perfil que extiende auth.users
-- ===================================================================
create table usuarios (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  nombres text not null,
  apellidos text not null,
  role user_role not null default 'alumno_virtual',
  avatar_url text,
  telefono text,
  dni text,
  fecha_nacimiento date,
  grado text,          -- ej "5° Secundaria"
  colegio text,
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index usuarios_role_idx on usuarios(role);
create index usuarios_activo_idx on usuarios(activo);
create trigger trg_usuarios_updated before update on usuarios
  for each row execute procedure set_updated_at();

-- ===================================================================
-- APODERADOS · Vinculados 1-N con alumnos
-- ===================================================================
create table apoderados (
  id uuid primary key default uuid_generate_v4(),
  alumno_id uuid not null references usuarios(id) on delete cascade,
  nombres text not null,
  parentesco text,     -- Padre, Madre, Tutor
  telefono text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index apoderados_alumno_idx on apoderados(alumno_id);
create trigger trg_apoderados_updated before update on apoderados
  for each row execute procedure set_updated_at();

-- ===================================================================
-- PROGRAMAS ACADÉMICOS · Catálogo público
-- ===================================================================
create table programas (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  descripcion text,
  target_grado text,
  modalidad modalidad not null default 'ambas',
  activo boolean not null default true,
  orden int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger trg_programas_updated before update on programas
  for each row execute procedure set_updated_at();

-- ===================================================================
-- CURSOS · Unidad académica concreta (ej. "Álgebra · 5° Sec")
-- ===================================================================
create table cursos (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  descripcion text,
  programa_id uuid references programas(id) on delete set null,
  docente_id uuid references usuarios(id) on delete set null,
  color text default '#ff1f8f',
  icon text default 'book',
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index cursos_docente_idx on cursos(docente_id);
create trigger trg_cursos_updated before update on cursos
  for each row execute procedure set_updated_at();

-- ===================================================================
-- INSCRIPCIONES · Alumno ↔ Curso (many-to-many)
-- ===================================================================
create table inscripciones (
  id uuid primary key default uuid_generate_v4(),
  alumno_id uuid not null references usuarios(id) on delete cascade,
  curso_id uuid not null references cursos(id) on delete cascade,
  fecha_inicio date not null default current_date,
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  unique (alumno_id, curso_id)
);
create index inscripciones_alumno_idx on inscripciones(alumno_id);
create index inscripciones_curso_idx on inscripciones(curso_id);

-- ===================================================================
-- CLASES · Sesiones programadas por curso
-- ===================================================================
create table clases (
  id uuid primary key default uuid_generate_v4(),
  curso_id uuid not null references cursos(id) on delete cascade,
  titulo text not null,
  descripcion text,
  fecha_inicio timestamptz not null,
  duracion_min int not null default 90,
  link_meet text,
  estado clase_estado not null default 'programada',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index clases_curso_idx on clases(curso_id);
create index clases_fecha_idx on clases(fecha_inicio);
create trigger trg_clases_updated before update on clases
  for each row execute procedure set_updated_at();

-- ===================================================================
-- ASISTENCIAS · Registradas por el docente
-- ===================================================================
create table asistencias (
  id uuid primary key default uuid_generate_v4(),
  clase_id uuid not null references clases(id) on delete cascade,
  alumno_id uuid not null references usuarios(id) on delete cascade,
  estado asistencia_estado not null,
  observacion text,
  registrado_por uuid references usuarios(id),
  created_at timestamptz not null default now(),
  unique (clase_id, alumno_id)
);
create index asistencias_alumno_idx on asistencias(alumno_id);
create index asistencias_clase_idx on asistencias(clase_id);

-- ===================================================================
-- MATERIALES · Recursos por curso (PDFs, videos, links)
-- ===================================================================
create table materiales (
  id uuid primary key default uuid_generate_v4(),
  curso_id uuid not null references cursos(id) on delete cascade,
  titulo text not null,
  descripcion text,
  tipo material_tipo not null default 'pdf',
  url text not null,            -- URL de Supabase Storage o externa
  size_kb int,
  subido_por uuid references usuarios(id),
  created_at timestamptz not null default now()
);
create index materiales_curso_idx on materiales(curso_id);

-- ===================================================================
-- AUTOEVALUACIÓN · El alumno califica cuánto aprendió
-- ===================================================================
create table autoevaluaciones (
  id uuid primary key default uuid_generate_v4(),
  alumno_id uuid not null references usuarios(id) on delete cascade,
  clase_id uuid not null references clases(id) on delete cascade,
  porcentaje int not null check (porcentaje between 0 and 100),
  comentario text,
  created_at timestamptz not null default now(),
  unique (alumno_id, clase_id)
);
create index autoevaluaciones_alumno_idx on autoevaluaciones(alumno_id);

-- ===================================================================
-- MONEDAS SMARTER · Movimientos del Banco
-- ===================================================================
-- Cada entrega o canjeo es una fila. El "balance" se calcula
-- sumando los movimientos (cantidad puede ser positiva o negativa).
create table monedas_movimientos (
  id uuid primary key default uuid_generate_v4(),
  alumno_id uuid not null references usuarios(id) on delete cascade,
  tipo_moneda moneda_tipo not null,
  cantidad int not null,        -- positivo = recibe, negativo = canjea
  motivo text not null,
  asignado_por uuid references usuarios(id),
  clase_id uuid references clases(id),  -- opcional
  created_at timestamptz not null default now()
);
create index monedas_alumno_idx on monedas_movimientos(alumno_id);

-- ===================================================================
-- RECOMENDACIONES SEMANALES · Redactadas por docente
-- ===================================================================
create table recomendaciones_semanales (
  id uuid primary key default uuid_generate_v4(),
  alumno_id uuid not null references usuarios(id) on delete cascade,
  docente_id uuid not null references usuarios(id) on delete cascade,
  curso_id uuid references cursos(id) on delete set null,
  semana_inicio date not null,
  contenido text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index recom_alumno_idx on recomendaciones_semanales(alumno_id);
create index recom_semana_idx on recomendaciones_semanales(semana_inicio desc);
create trigger trg_recom_updated before update on recomendaciones_semanales
  for each row execute procedure set_updated_at();

-- ===================================================================
-- MENSAJES · Chat interno (1-a-1 simple, sin conversaciones group por ahora)
-- ===================================================================
create table mensajes (
  id uuid primary key default uuid_generate_v4(),
  sender_id uuid not null references usuarios(id) on delete cascade,
  receiver_id uuid not null references usuarios(id) on delete cascade,
  contenido text not null,
  leido boolean not null default false,
  created_at timestamptz not null default now()
);
create index mensajes_sender_idx on mensajes(sender_id);
create index mensajes_receiver_idx on mensajes(receiver_id);
create index mensajes_pair_idx on mensajes(sender_id, receiver_id, created_at desc);

-- ===================================================================
-- CONSULTAS DE INSCRIPCIÓN · Formulario público
-- ===================================================================
create table consultas_inscripcion (
  id uuid primary key default uuid_generate_v4(),
  alumno_nombre text not null,
  grado text,
  programa_interes text,
  modalidad modalidad not null default 'virtual',
  apoderado_nombre text,
  whatsapp text not null,
  email text,
  comentario text,
  atendido boolean not null default false,
  atendido_por uuid references usuarios(id),
  atendido_at timestamptz,
  created_at timestamptz not null default now()
);
create index consultas_atendido_idx on consultas_inscripcion(atendido, created_at desc);

-- ===================================================================
-- CONTENIDO PÚBLICO · Materiales gratuitos y testimonios (editables vía CMS)
-- ===================================================================
create table materiales_publicos (
  id uuid primary key default uuid_generate_v4(),
  titulo text not null,
  descripcion text,
  url_archivo text not null,
  grado text,
  paginas int,
  activo boolean not null default true,
  orden int not null default 0,
  created_at timestamptz not null default now()
);

create table testimonios (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  rol text,                    -- "Madre de familia", "Alumno", etc
  contenido text not null,
  avatar_url text,
  activo boolean not null default true,
  orden int not null default 0,
  created_at timestamptz not null default now()
);

-- ===================================================================
-- CANJES DEL BANCO · Catálogo de la tienda
-- ===================================================================
create table canje_items (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  descripcion text,
  categoria text not null,          -- 'skins', 'stickers', 'premios'
  imagen_url text,
  precio_tipo moneda_tipo not null,
  precio_cantidad int not null,
  stock int,                        -- null = ilimitado
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

create table canjes_realizados (
  id uuid primary key default uuid_generate_v4(),
  alumno_id uuid not null references usuarios(id) on delete cascade,
  item_id uuid not null references canje_items(id) on delete restrict,
  entregado boolean not null default false,
  entregado_por uuid references usuarios(id),
  entregado_at timestamptz,
  created_at timestamptz not null default now()
);
create index canjes_alumno_idx on canjes_realizados(alumno_id);

-- ===================================================================
-- VISTAS · Para consultas frecuentes (balance de monedas)
-- ===================================================================
create view v_balance_monedas as
select
  alumno_id,
  tipo_moneda,
  coalesce(sum(cantidad), 0) as balance
from monedas_movimientos
group by alumno_id, tipo_moneda;
