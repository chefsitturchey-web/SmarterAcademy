/**
 * Repositorios del contenido público editable desde el CMS:
 * programas, materiales gratis y testimonios.
 *
 * Estos tres comparten estructura (campos activo + orden) y un set
 * de operaciones idéntico (list, create, update, toggleActivo,
 * delete), así que conviene tenerlos en un mismo archivo para
 * mantener consistencia y reducir boilerplate.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Programa, Modalidad } from "@/types/database";

export interface MaterialPublico {
  id: string;
  titulo: string;
  descripcion: string | null;
  url_archivo: string;
  grado: string | null;
  paginas: number | null;
  activo: boolean;
  orden: number;
}

export interface Testimonio {
  id: string;
  nombre: string;
  rol: string | null;
  contenido: string;
  avatar_url: string | null;
  activo: boolean;
  orden: number;
}

export class ProgramasRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listAll(): Promise<Programa[]> {
    const { data, error } = await this.supabase
      .from("programas")
      .select("*")
      .order("orden", { ascending: true });
    if (error) throw error;
    return data ?? [];
  }

  async create(args: {
    nombre: string;
    descripcion?: string;
    target_grado?: string;
    modalidad: Modalidad;
    orden: number;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("programas")
      .insert({
        nombre: args.nombre,
        descripcion: args.descripcion ?? null,
        target_grado: args.target_grado ?? null,
        modalidad: args.modalidad,
        orden: args.orden,
        activo: true,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async toggleActivo(id: string, activo: boolean) {
    const { error } = await this.supabase
      .from("programas")
      .update({ activo: !activo })
      .eq("id", id);
    if (error) throw error;
  }

  async remove(id: string) {
    const { error } = await this.supabase.from("programas").delete().eq("id", id);
    if (error) throw error;
  }
}

export class MaterialesPublicosRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listAll(): Promise<MaterialPublico[]> {
    const { data, error } = await this.supabase
      .from("materiales_publicos")
      .select("*")
      .order("orden", { ascending: true });
    if (error) throw error;
    return (data ?? []) as MaterialPublico[];
  }

  async create(args: {
    titulo: string;
    descripcion?: string;
    url_archivo: string;
    grado?: string;
    paginas?: number;
    orden: number;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("materiales_publicos")
      .insert({
        titulo: args.titulo,
        descripcion: args.descripcion ?? null,
        url_archivo: args.url_archivo,
        grado: args.grado ?? null,
        paginas: args.paginas ?? null,
        orden: args.orden,
        activo: true,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async toggleActivo(id: string, activo: boolean) {
    const { error } = await this.supabase
      .from("materiales_publicos")
      .update({ activo: !activo })
      .eq("id", id);
    if (error) throw error;
  }

  async remove(id: string) {
    const { error } = await this.supabase
      .from("materiales_publicos")
      .delete()
      .eq("id", id);
    if (error) throw error;
  }
}

export class TestimoniosRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listAll(): Promise<Testimonio[]> {
    const { data, error } = await this.supabase
      .from("testimonios")
      .select("*")
      .order("orden", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Testimonio[];
  }

  async create(args: {
    nombre: string;
    rol?: string;
    contenido: string;
    avatar_url?: string;
    orden: number;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("testimonios")
      .insert({
        nombre: args.nombre,
        rol: args.rol ?? null,
        contenido: args.contenido,
        avatar_url: args.avatar_url ?? null,
        orden: args.orden,
        activo: true,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async toggleActivo(id: string, activo: boolean) {
    const { error } = await this.supabase
      .from("testimonios")
      .update({ activo: !activo })
      .eq("id", id);
    if (error) throw error;
  }

  async remove(id: string) {
    const { error } = await this.supabase.from("testimonios").delete().eq("id", id);
    if (error) throw error;
  }
}
