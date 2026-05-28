/**
 * Tipos generados a partir del schema Supabase.
 *
 * En producción este archivo lo regenera el script `pnpm run db:types`
 * (ver package.json). Mientras tanto, exporta los tipos críticos a mano
 * para que el resto del código tenga seguridad de tipos.
 */

export type UserRole =
  | "alumno_virtual"
  | "alumno_presencial"
  | "docente"
  | "coordinador"
  | "admin";

export type Modalidad = "virtual" | "presencial" | "ambas";
export type ClaseEstado = "programada" | "en_vivo" | "terminada" | "cancelada";
export type AsistenciaEstado = "presente" | "tarde" | "falta" | "justificada";
export type MaterialTipo = "pdf" | "video" | "link" | "imagen";
export type MonedaTipo = "circulo" | "triangulo" | "cuadrado" | "jefe";

export interface Usuario {
  id: string;
  email: string;
  nombres: string;
  apellidos: string;
  role: UserRole;
  avatar_url: string | null;
  telefono: string | null;
  dni: string | null;
  fecha_nacimiento: string | null;
  grado: string | null;
  colegio: string | null;
  activo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Apoderado {
  id: string;
  alumno_id: string;
  nombres: string;
  parentesco: string | null;
  telefono: string | null;
  email: string | null;
}

export interface Programa {
  id: string;
  nombre: string;
  descripcion: string | null;
  target_grado: string | null;
  modalidad: Modalidad;
  activo: boolean;
  orden: number;
}

export interface Curso {
  id: string;
  nombre: string;
  descripcion: string | null;
  programa_id: string | null;
  docente_id: string | null;
  color: string;
  icon: string;
  activo: boolean;
  created_at: string;
}

export interface Clase {
  id: string;
  curso_id: string;
  titulo: string;
  descripcion: string | null;
  fecha_inicio: string;
  duracion_min: number;
  link_meet: string | null;
  estado: ClaseEstado;
}

export interface Asistencia {
  id: string;
  clase_id: string;
  alumno_id: string;
  estado: AsistenciaEstado;
  observacion: string | null;
  registrado_por: string | null;
  created_at: string;
}

export interface Material {
  id: string;
  curso_id: string;
  titulo: string;
  descripcion: string | null;
  tipo: MaterialTipo;
  url: string;
  size_kb: number | null;
  subido_por: string | null;
  created_at: string;
}

export interface Autoevaluacion {
  id: string;
  alumno_id: string;
  clase_id: string;
  porcentaje: number;
  comentario: string | null;
  created_at: string;
}

export interface MonedaMovimiento {
  id: string;
  alumno_id: string;
  tipo_moneda: MonedaTipo;
  cantidad: number;
  motivo: string;
  asignado_por: string | null;
  clase_id: string | null;
  created_at: string;
}

export interface RecomendacionSemanal {
  id: string;
  alumno_id: string;
  docente_id: string;
  curso_id: string | null;
  semana_inicio: string;
  contenido: string;
  created_at: string;
  updated_at: string;
}

export interface Mensaje {
  id: string;
  sender_id: string;
  receiver_id: string;
  contenido: string;
  leido: boolean;
  created_at: string;
}

export interface ConsultaInscripcion {
  id: string;
  alumno_nombre: string;
  grado: string | null;
  programa_interes: string | null;
  modalidad: Modalidad;
  apoderado_nombre: string | null;
  whatsapp: string;
  email: string | null;
  comentario: string | null;
  atendido: boolean;
  created_at: string;
}

export interface CanjeItem {
  id: string;
  nombre: string;
  descripcion: string | null;
  categoria: string;
  imagen_url: string | null;
  precio_tipo: MonedaTipo;
  precio_cantidad: number;
  stock: number | null;
  activo: boolean;
}
