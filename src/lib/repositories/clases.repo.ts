import type { SupabaseClient } from "@supabase/supabase-js";
import type { Clase } from "@/types/database";

export interface ClaseConCurso extends Clase {
  curso: { id: string; nombre: string; color: string };
}

export class ClasesRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  /**
   * Próximas N clases del alumno, ordenadas ascendentemente por fecha.
   * Filtra solo clases programadas/en_vivo.
   */
  async upcomingForAlumno(alumnoId: string, limit = 5): Promise<ClaseConCurso[]> {
    const { data, error } = await this.supabase
      .from("clases")
      .select(
        `
        id, curso_id, titulo, descripcion, fecha_inicio, duracion_min,
        link_meet, estado,
        curso:cursos!inner(id, nombre, color)
      `
      )
      .gte("fecha_inicio", new Date().toISOString())
      .in("estado", ["programada", "en_vivo"])
      .in(
        "curso_id",
        (await this.supabase
          .from("inscripciones")
          .select("curso_id")
          .eq("alumno_id", alumnoId)
          .then((r) => (r.data ?? []).map((i) => i.curso_id as string))) ?? []
      )
      .order("fecha_inicio", { ascending: true })
      .limit(limit);

    if (error) throw error;
    return (data ?? []) as unknown as ClaseConCurso[];
  }

  async listByCurso(cursoId: string): Promise<Clase[]> {
    const { data, error } = await this.supabase
      .from("clases")
      .select("*")
      .eq("curso_id", cursoId)
      .order("fecha_inicio", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Clase[];
  }

  async getById(id: string): Promise<Clase | null> {
    const { data } = await this.supabase
      .from("clases")
      .select("*")
      .eq("id", id)
      .single<Clase>();
    return data;
  }

  /**
   * Clases del alumno en una semana específica (lunes 00:00 a domingo 23:59).
   * Devuelve también el curso join'd para pintar el grid con el color.
   */
  async weekForAlumno(alumnoId: string, weekStart: Date): Promise<ClaseConCurso[]> {
    const start = new Date(weekStart);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    const inscritos = await this.supabase
      .from("inscripciones")
      .select("curso_id")
      .eq("alumno_id", alumnoId);
    const cursoIds = (inscritos.data ?? []).map((i) => i.curso_id as string);
    if (cursoIds.length === 0) return [];

    const { data, error } = await this.supabase
      .from("clases")
      .select(`*, curso:cursos!inner(id, nombre, color)`)
      .in("curso_id", cursoIds)
      .gte("fecha_inicio", start.toISOString())
      .lt("fecha_inicio", end.toISOString())
      .order("fecha_inicio");

    if (error) throw error;
    return (data ?? []) as unknown as ClaseConCurso[];
  }

  async semanaForDocente(docenteId: string): Promise<ClaseConCurso[]> {
    const inicioSemana = new Date();
    const fin = new Date();
    fin.setDate(fin.getDate() + 7);

    const { data, error } = await this.supabase
      .from("clases")
      .select(`*, curso:cursos!inner(id, nombre, color, docente_id)`)
      .eq("curso.docente_id", docenteId)
      .gte("fecha_inicio", inicioSemana.toISOString())
      .lte("fecha_inicio", fin.toISOString())
      .order("fecha_inicio");

    if (error) throw error;
    return (data ?? []) as unknown as ClaseConCurso[];
  }
}
