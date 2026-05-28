import type { UserRole } from "@/types/database";
import { ROUTES } from "./routes";

/**
 * Para cada rol, define a qué ruta debe ir tras hacer login.
 * El middleware usa esto para redirigir automáticamente.
 */
export const ROLE_HOME: Record<UserRole, string> = {
  alumno_virtual: ROUTES.portal,
  alumno_presencial: ROUTES.asistencias,
  docente: ROUTES.docente,
  coordinador: ROUTES.admin,
  admin: ROUTES.admin,
};

/**
 * Permisos de acceso por sección. El middleware bloquea
 * rutas no permitidas. Las reglas aquí son una segunda capa
 * sobre RLS de Supabase.
 */
export const ROLE_CAN_ACCESS: Record<UserRole, readonly string[]> = {
  alumno_virtual: [
    ROUTES.portal,
    ROUTES.cursos,
    ROUTES.horario,
    ROUTES.banco,
    ROUTES.mensajes,
    ROUTES.perfil,
    ROUTES.asistencias,
    ROUTES.recomendaciones,
  ],
  alumno_presencial: [
    ROUTES.asistencias,
    ROUTES.recomendaciones,
    ROUTES.perfil,
  ],
  docente: ["/docente", ROUTES.mensajes, ROUTES.perfil],
  coordinador: ["/admin", "/docente", ROUTES.perfil],
  admin: ["/admin", "/docente", "/portal", ROUTES.perfil],
} as const;

export function canAccess(role: UserRole, pathname: string): boolean {
  return ROLE_CAN_ACCESS[role].some((prefix) => pathname.startsWith(prefix));
}
