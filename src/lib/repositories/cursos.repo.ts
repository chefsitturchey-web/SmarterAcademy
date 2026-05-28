/**
 * Repositorio de cursos · centraliza queries a la tabla `cursos`.
 *
 * Ventajas de tener un repo en lugar de queries sueltas en componentes:
 *  · Renombrar columnas o cambiar la BD solo toca este archivo.
 *  · Los componentes consumen una API tipada y descriptiva.
 *  · Cualquier optimización (caché, batching) vive aquí.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Curso } from "@/types/database";

export interface CursoConProgreso extends Curso {
  total_clases: number;
  clases_terminadas: number;
  porcentaje: number;
}

export class CursosRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listMine(alumnoId: string): Promise<CursoConProgreso[]> {
    const { data, error } = await this.supabase
      .from("inscripciones")
      .select(
        `
        curso:cursos (
          id, nombre, descripcion, programa_id, docente_id,
          color, icon, activo, created_at
        ),
        clases:cursos!inner(
          clases(id, estado)
        )
      `
      )
      .eq("alumno_id", alumnoId);

    if (error) throw error;

    // Aplanar y calcular progreso por curso
    return (data ?? []).map((row): CursoConProgreso => {
      const curso = (row as { curso: Curso }).curso;
      const clases =
        ((row as unknown as { clases: { clases: { estado: string }[] }[] })
          .clases?.[0]?.clases ?? []);
      const total = clases.length;
      const done = clases.filter((c) => c.estado === "terminada").length;
      return {
        ...curso,
        total_clases: total,
        clases_terminadas: done,
        porcentaje: total === 0 ? 0 : Math.round((done / total) * 100),
      };
    });
  }

  async getById(id: string): Promise<Curso | null> {
    const { data } = await this.supabase
      .from("cursos")
      .select("*")
      .eq("id", id)
      .single<Curso>();
    return data;
  }

  async listByDocente(docenteId: string): Promise<Curso[]> {
    const { data, error } = await this.supabase
      .from("cursos")
      .select("*")
      .eq("docente_id", docenteId)
      .eq("activo", true);
    if (error) throw error;
    return data ?? [];
  }

  async listAll(): Promise<Curso[]> {
    const { data, error } = await this.supabase
      .from("cursos")
      .select("*")
      .order("nombre", { ascending: true });
    if (error) throw error;
    return data ?? [];
  }

  async create(args: {
    nombre: string;
    descripcion?: string;
    programaId?: string;
    docenteId?: string;
    color?: string;
    icon?: string;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("cursos")
      .insert({
        nombre: args.nombre,
        descripcion: args.descripcion ?? null,
        programa_id: args.programaId ?? null,
        docente_id: args.docenteId ?? null,
        color: args.color ?? "#ff1f8f",
        icon: args.icon ?? "book",
        activo: true,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async update(id: string, patch: Partial<{
    nombre: string;
    descripcion: string | null;
    programa_id: string | null;
    docente_id: string | null;
    color: string;
    icon: string;
    activo: boolean;
  }>): Promise<void> {
    const { error } = await this.supabase
      .from("cursos")
      .update(patch)
      .eq("id", id);
    if (error) throw error;
  }
}
