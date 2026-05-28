import type { SupabaseClient } from "@supabase/supabase-js";
import type { Asistencia, AsistenciaEstado } from "@/types/database";

export interface AsistenciaConClase extends Asistencia {
  clase: { titulo: string; fecha_inicio: string; curso: { nombre: string; color: string } };
}

export interface ResumenAsistencia {
  total: number;
  presentes: number;
  tardes: number;
  faltas: number;
  porcentaje: number;
}

export class AsistenciasRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listForAlumno(alumnoId: string, limit = 30): Promise<AsistenciaConClase[]> {
    const { data, error } = await this.supabase
      .from("asistencias")
      .select(
        `
        *,
        clase:clases!inner(
          titulo, fecha_inicio,
          curso:cursos!inner(nombre, color)
        )
      `
      )
      .eq("alumno_id", alumnoId)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data ?? []) as unknown as AsistenciaConClase[];
  }

  async resumen(alumnoId: string): Promise<ResumenAsistencia> {
    const { data, error } = await this.supabase
      .from("asistencias")
      .select("estado")
      .eq("alumno_id", alumnoId);
    if (error) throw error;
    const total = (data ?? []).length;
    const presentes = (data ?? []).filter((a) => a.estado === "presente").length;
    const tardes = (data ?? []).filter((a) => a.estado === "tarde").length;
    const faltas = (data ?? []).filter((a) => a.estado === "falta").length;
    return {
      total,
      presentes,
      tardes,
      faltas,
      porcentaje: total === 0 ? 0 : Math.round(((presentes + tardes) / total) * 100),
    };
  }

  async registrar(args: {
    claseId: string;
    alumnoId: string;
    estado: AsistenciaEstado;
    observacion?: string;
    registradoPor: string;
  }) {
    const { error } = await this.supabase
      .from("asistencias")
      .upsert(
        {
          clase_id: args.claseId,
          alumno_id: args.alumnoId,
          estado: args.estado,
          observacion: args.observacion ?? null,
          registrado_por: args.registradoPor,
        },
        { onConflict: "clase_id,alumno_id" }
      );
    if (error) throw error;
  }
}
