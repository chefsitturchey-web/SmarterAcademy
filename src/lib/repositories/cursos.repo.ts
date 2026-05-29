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
    // 1) Cursos en los que el alumno está inscrito
    const { data: insc, error: inscErr } = await this.supabase
      .from("inscripciones")
      .select(`curso:cursos!inner(*)`)
      .eq("alumno_id", alumnoId);
    if (inscErr) throw inscErr;

    type InscRow = { curso: Curso };
    const cursos = ((insc ?? []) as unknown as InscRow[]).map((r) => r.curso);
    if (cursos.length === 0) return [];

    // 2) Estado de las clases de esos cursos (1 sola query batch)
    const cursoIds = cursos.map((c) => c.id);
    const { data: clases, error: clasesErr } = await this.supabase
      .from("clases")
      .select("curso_id, estado")
      .in("curso_id", cursoIds);
    if (clasesErr) throw clasesErr;

    // 3) Agregar conteo por curso en memoria
    const agg = new Map<string, { total: number; done: number }>();
    ((clases ?? []) as { curso_id: string; estado: string }[]).forEach((c) => {
      const cur = agg.get(c.curso_id) ?? { total: 0, done: 0 };
      cur.total += 1;
      if (c.estado === "terminada") cur.done += 1;
      agg.set(c.curso_id, cur);
    });

    return cursos.map((curso): CursoConProgreso => {
      const a = agg.get(curso.id) ?? { total: 0, done: 0 };
      return {
        ...curso,
        total_clases: a.total,
        clases_terminadas: a.done,
        porcentaje: a.total === 0 ? 0 : Math.round((a.done / a.total) * 100),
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
