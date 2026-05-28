import type { SupabaseClient } from "@supabase/supabase-js";
import type { RecomendacionSemanal } from "@/types/database";

export interface RecomendacionConDocente extends RecomendacionSemanal {
  docente: { nombres: string; apellidos: string };
  curso: { nombre: string } | null;
}

export class RecomendacionesRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listForAlumno(alumnoId: string): Promise<RecomendacionConDocente[]> {
    const { data, error } = await this.supabase
      .from("recomendaciones_semanales")
      .select(
        `
        id, alumno_id, docente_id, curso_id, semana_inicio, contenido,
        created_at, updated_at,
        docente:usuarios!recomendaciones_semanales_docente_id_fkey(nombres, apellidos),
        curso:cursos(nombre)
      `
      )
      .eq("alumno_id", alumnoId)
      .order("semana_inicio", { ascending: false });
    if (error) throw error;
    return (data ?? []) as unknown as RecomendacionConDocente[];
  }

  async create(args: {
    alumnoId: string;
    docenteId: string;
    cursoId?: string;
    semanaInicio: string; // ISO date 'YYYY-MM-DD'
    contenido: string;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("recomendaciones_semanales")
      .insert({
        alumno_id: args.alumnoId,
        docente_id: args.docenteId,
        curso_id: args.cursoId ?? null,
        semana_inicio: args.semanaInicio,
        contenido: args.contenido,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }
}
