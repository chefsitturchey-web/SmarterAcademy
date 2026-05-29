"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const CanjearSchema = z.object({
  item_id: z.string().uuid(),
});

export type CanjearState = { ok?: boolean; error?: string; itemNombre?: string };

/**
 * Canjea un item de la tienda SMARTER. Solo alumno_virtual puede.
 *
 * Flujo:
 *  1. Verificar rol y obtener el item con su precio.
 *  2. MonedasRepo.canjear valida saldo equivalente en círculos y
 *     escribe el movimiento negativo (puede tirar SALDO_INSUFICIENTE).
 *  3. CanjesRepo.registrarCanje crea el registro en canjes_realizados.
 *
 * Si el paso 3 falla después del paso 2, queda un movimiento negativo
 * sin canje. Es preferible (al revés sería peor: canje sin pago).
 * Una versión más robusta haría una transacción RPC.
 */
export async function canjearItemAction(
  _prev: CanjearState,
  formData: FormData
): Promise<CanjearState> {
  const user = await requireCurrentUser();
  if (user.role !== "alumno_virtual") {
    return { error: "Solo los alumnos virtuales pueden canjear en la tienda." };
  }

  const parsed = CanjearSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Datos inválidos" };

  const repos = await getRepos();
  const item = await repos.canjes.getItem(parsed.data.item_id);
  if (!item || !item.activo) {
    return { error: "Este item ya no está disponible." };
  }

  try {
    await repos.monedas.canjear({
      alumnoId: user.id,
      tipo: item.precio_tipo,
      cantidad: item.precio_cantidad,
      motivo: `Canje · ${item.nombre}`,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes("SALDO_INSUFICIENTE")) {
      return { error: "No tienes monedas suficientes para canjear este premio." };
    }
    console.error("[canjearItem] descontar monedas falló", e);
    return { error: "No pudimos procesar el canje. Intenta de nuevo." };
  }

  try {
    await repos.canjes.registrarCanje({
      alumnoId: user.id,
      itemId: item.id,
    });
  } catch (e) {
    console.error("[canjearItem] registrar canje falló", e);
    return { error: "Cobramos las monedas pero falló el registro. Avísale a tu coordinador." };
  }

  revalidatePath("/banco");
  return { ok: true, itemNombre: item.nombre };
}
