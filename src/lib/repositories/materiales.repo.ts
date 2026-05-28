import type { SupabaseClient } from "@supabase/supabase-js";
import type { Material, MaterialTipo } from "@/types/database";

export class MaterialesRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async listByCurso(cursoId: string, limit = 50): Promise<Material[]> {
    const { data, error } = await this.supabase
      .from("materiales")
      .select("*")
      .eq("curso_id", cursoId)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data ?? []) as Material[];
  }

  async create(args: {
    cursoId: string;
    titulo: string;
    descripcion?: string;
    tipo: MaterialTipo;
    url: string;
    sizeKb?: number;
    subidoPor: string;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("materiales")
      .insert({
        curso_id: args.cursoId,
        titulo: args.titulo,
        descripcion: args.descripcion ?? null,
        tipo: args.tipo,
        url: args.url,
        size_kb: args.sizeKb ?? null,
        subido_por: args.subidoPor,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("materiales").delete().eq("id", id);
    if (error) throw error;
  }
}
