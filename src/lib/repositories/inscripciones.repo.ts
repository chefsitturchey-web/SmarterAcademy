import type { SupabaseClient } from "@supabase/supabase-js";
import type { Usuario } from "@/types/database";

export interface InscritoConUsuario {
  inscripcion_id: string;
  alumno: Usuario;
  fecha_inicio: string;
  activo: boolean;
}

export class InscripcionesRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  /** Alumnos inscritos en un curso (con datos del alumno). */
  async listByCurso(cursoId: string): Promise<InscritoConUsuario[]> {
    const { data, error } = await this.supabase
      .from("inscripciones")
      .select(
        `id, fecha_inicio, activo,
         alumno:usuarios!inscripciones_alumno_id_fkey(*)`
      )
      .eq("curso_id", cursoId)
      .order("fecha_inicio", { ascending: false });
    if (error) throw error;
    type Row = { id: string; fecha_inicio: string; activo: boolean; alumno: Usuario };
    return ((data ?? []) as unknown as Row[]).map((r) => ({
      inscripcion_id: r.id,
      alumno: r.alumno,
      fecha_inicio: r.fecha_inicio,
      activo: r.activo,
    }));
  }

  async enroll(cursoId: string, alumnoId: string): Promise<void> {
    const { error } = await this.supabase
      .from("inscripciones")
      .insert({ curso_id: cursoId, alumno_id: alumnoId, activo: true });
    if (error) throw error;
  }

  async unenroll(inscripcionId: string): Promise<void> {
    const { error } = await this.supabase
      .from("inscripciones")
      .delete()
      .eq("id", inscripcionId);
    if (error) throw error;
  }

  async toggleActivo(inscripcionId: string, activo: boolean): Promise<void> {
    const { error } = await this.supabase
      .from("inscripciones")
      .update({ activo: !activo })
      .eq("id", inscripcionId);
    if (error) throw error;
  }
}
