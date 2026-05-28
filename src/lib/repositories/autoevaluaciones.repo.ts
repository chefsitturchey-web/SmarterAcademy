import type { SupabaseClient } from "@supabase/supabase-js";
import type { Autoevaluacion } from "@/types/database";

export class AutoevaluacionesRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  /**
   * Mapa clase_id → autoevaluacion del alumno para esa clase.
   * Útil para hidratar el detalle de curso o el dashboard.
   */
  async byAlumnoMap(
    alumnoId: string,
    claseIds: string[]
  ): Promise<Map<string, Autoevaluacion>> {
    if (claseIds.length === 0) return new Map();
    const { data, error } = await this.supabase
      .from("autoevaluaciones")
      .select("*")
      .eq("alumno_id", alumnoId)
      .in("clase_id", claseIds);
    if (error) throw error;
    const m = new Map<string, Autoevaluacion>();
    (data ?? []).forEach((a) => m.set((a as Autoevaluacion).clase_id, a as Autoevaluacion));
    return m;
  }

  async promedioByCurso(
    alumnoId: string,
    cursoId: string
  ): Promise<{ promedio: number; total: number }> {
    const { data, error } = await this.supabase
      .from("autoevaluaciones")
      .select("porcentaje, clase:clases!inner(curso_id)")
      .eq("alumno_id", alumnoId)
      .eq("clase.curso_id", cursoId);
    if (error) throw error;
    const rows = (data ?? []) as unknown as { porcentaje: number }[];
    if (rows.length === 0) return { promedio: 0, total: 0 };
    const sum = rows.reduce((a, r) => a + r.porcentaje, 0);
    return { promedio: Math.round(sum / rows.length), total: rows.length };
  }

  /** Upsert (un alumno solo tiene una autoeval por clase). */
  async registrar(args: {
    alumnoId: string;
    claseId: string;
    porcentaje: number;
    comentario?: string;
  }): Promise<void> {
    const { error } = await this.supabase
      .from("autoevaluaciones")
      .upsert(
        {
          alumno_id: args.alumnoId,
          clase_id: args.claseId,
          porcentaje: args.porcentaje,
          comentario: args.comentario ?? null,
        },
        { onConflict: "alumno_id,clase_id" }
      );
    if (error) throw error;
  }
}
