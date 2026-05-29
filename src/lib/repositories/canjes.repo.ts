import type { SupabaseClient } from "@supabase/supabase-js";
import type { CanjeItem, MonedaTipo } from "@/types/database";

export interface CanjeRealizado {
  id: string;
  alumno_id: string;
  item_id: string;
  item: { nombre: string; categoria: string; imagen_url: string | null };
  entregado: boolean;
  created_at: string;
}

export class CanjesRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  /** Items disponibles en la tienda (activos). */
  async listItems(categoria?: string): Promise<CanjeItem[]> {
    let q = this.supabase
      .from("canje_items")
      .select("*")
      .eq("activo", true)
      .order("precio_cantidad", { ascending: true });
    if (categoria && categoria !== "todos") q = q.eq("categoria", categoria);
    const { data, error } = await q;
    if (error) throw error;
    return (data ?? []) as CanjeItem[];
  }

  /** Categorías disponibles (distinct sobre items activos). */
  async listCategorias(): Promise<string[]> {
    const { data } = await this.supabase
      .from("canje_items")
      .select("categoria")
      .eq("activo", true);
    const set = new Set<string>();
    (data ?? []).forEach((r) => set.add(r.categoria as string));
    return Array.from(set);
  }

  /** Canjes realizados por un alumno (con datos del item). */
  async listRealizadosByAlumno(alumnoId: string): Promise<CanjeRealizado[]> {
    const { data, error } = await this.supabase
      .from("canjes_realizados")
      .select(
        `id, alumno_id, item_id, entregado, created_at,
         item:canje_items!inner(nombre, categoria, imagen_url)`
      )
      .eq("alumno_id", alumnoId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as unknown as CanjeRealizado[];
  }

  /** Obtiene un item por id (para validar precio en server action). */
  async getItem(id: string): Promise<CanjeItem | null> {
    const { data } = await this.supabase
      .from("canje_items")
      .select("*")
      .eq("id", id)
      .single<CanjeItem>();
    return data;
  }

  /** Registra el canje (la deducción de saldo va en MonedasRepo.canjear). */
  async registrarCanje(args: { alumnoId: string; itemId: string }): Promise<string> {
    const { data, error } = await this.supabase
      .from("canjes_realizados")
      .insert({ alumno_id: args.alumnoId, item_id: args.itemId })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  /**
   * Para mostrar texto "Vale X de Y" en la UI.
   */
  static precioTexto(tipo: MonedaTipo, cantidad: number) {
    const label = ({ circulo: "Círculo", triangulo: "Triángulo", cuadrado: "Cuadrado", jefe: "Jefe" } as const)[tipo];
    return `${cantidad} ${label}${cantidad === 1 ? "" : "s"}`;
  }
}
