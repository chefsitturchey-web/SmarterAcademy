import type { SupabaseClient } from "@supabase/supabase-js";
import type { MonedaMovimiento, MonedaTipo } from "@/types/database";
import { balanceEnCirculos, MONEDA_VALOR } from "@/lib/constants/monedas";

export type Balance = Record<MonedaTipo, number>;

const ZERO_BALANCE: Balance = { circulo: 0, triangulo: 0, cuadrado: 0, jefe: 0 };

export class MonedasRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async balanceFor(alumnoId: string): Promise<Balance> {
    const { data, error } = await this.supabase
      .from("v_balance_monedas")
      .select("tipo_moneda, balance")
      .eq("alumno_id", alumnoId);

    if (error) throw error;

    const balance: Balance = { ...ZERO_BALANCE };
    for (const row of data ?? []) {
      balance[row.tipo_moneda as MonedaTipo] = row.balance as number;
    }
    return balance;
  }

  async balanceEquivalente(alumnoId: string): Promise<number> {
    const balance = await this.balanceFor(alumnoId);
    return balanceEnCirculos(balance);
  }

  async historial(alumnoId: string, limit = 20): Promise<MonedaMovimiento[]> {
    const { data, error } = await this.supabase
      .from("monedas_movimientos")
      .select("*")
      .eq("alumno_id", alumnoId)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data ?? []) as MonedaMovimiento[];
  }

  /**
   * Asignación de monedas por parte del docente.
   * Devuelve el id del movimiento creado.
   */
  async asignar(args: {
    alumnoId: string;
    tipo: MonedaTipo;
    cantidad: number;
    motivo: string;
    asignadoPor: string;
    claseId?: string;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("monedas_movimientos")
      .insert({
        alumno_id: args.alumnoId,
        tipo_moneda: args.tipo,
        cantidad: args.cantidad,
        motivo: args.motivo,
        asignado_por: args.asignadoPor,
        clase_id: args.claseId ?? null,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  /**
   * Canjeo: valida balance equivalente y registra el movimiento negativo.
   * Lanza error si no hay saldo suficiente.
   */
  async canjear(args: {
    alumnoId: string;
    tipo: MonedaTipo;
    cantidad: number;
    motivo: string;
  }): Promise<void> {
    const balance = await this.balanceFor(args.alumnoId);
    const totalActual = balanceEnCirculos(balance);
    const costoEnCirculos = args.cantidad * MONEDA_VALOR[args.tipo];
    if (totalActual < costoEnCirculos) {
      throw new Error("SALDO_INSUFICIENTE");
    }

    const { error } = await this.supabase.from("monedas_movimientos").insert({
      alumno_id: args.alumnoId,
      tipo_moneda: args.tipo,
      cantidad: -args.cantidad,
      motivo: args.motivo,
      asignado_por: args.alumnoId,
    });
    if (error) throw error;
  }
}
