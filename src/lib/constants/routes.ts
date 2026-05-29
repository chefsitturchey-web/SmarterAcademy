/**
 * Catálogo único de rutas. Importar siempre desde aquí para evitar
 * strings sueltos por la app y permitir refactors seguros.
 */
export const ROUTES = {
  // públicas
  home: "/",
  login: "/login",

  // alumno
  portal: "/portal",
  cursos: "/cursos",
  horario: "/horario",
  banco: "/banco",
  mensajes: "/mensajes",
  perfil: "/perfil",
  asistencias: "/asistencias",       // alumno presencial
  recomendaciones: "/recomendaciones", // alumno presencial

  // docente
  docente: "/docente",
  docenteAlumnos: "/docente/alumnos",
  docenteAsistencia: "/docente/asistencia",
  docenteMonedas: "/docente/monedas",
  docenteRecomendaciones: "/docente/recomendaciones",

  // admin
  admin: "/admin",
  adminUsuarios: "/admin/usuarios",
  adminCursos: "/admin/cursos",
  adminConsultas: "/admin/consultas",
  adminContenido: "/admin/contenido",
} as const;
