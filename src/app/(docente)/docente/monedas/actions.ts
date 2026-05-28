"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import type { MonedaTipo } from "@/types/database";

const AsignarSchema = z.object({
  alumno_id: z.string().uuid(),
  tipo_moneda: z.enum(["circulo", "triangulo", "cuadrado", "jefe"]),
  cantidad: z.coerce.number().int().min(1, "Debe ser al menos 1").max(50, "Máximo 50 por asignación"),
  motivo: z.string().min(3, "Escribe un motivo breve"),
  clase_id: z.string().uuid().optional(),
});

export type AsignarState = { ok?: boolean; error?: string };

export async function asignarMonedasAction(
  _prev: AsignarState,
  formData: FormData
): Promise<AsignarState> {
  const user = await requireCurrentUser();
  if (user.role !== "docente" && user.role !== "admin" && user.role !== "coordinador") {
    return { error: "FORBIDDEN" };
  }

  const parsed = AsignarSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Datos inválidos" };
  }

  const repos = await getRepos();
  try {
    await repos.monedas.asignar({
      alumnoId: parsed.data.alumno_id,
      tipo: parsed.data.tipo_moneda as MonedaTipo,
      cantidad: parsed.data.cantidad,
      motivo: parsed.data.motivo,
      asignadoPor: user.id,
      claseId: parsed.data.clase_id,
    });
    revalidatePath("/docente/monedas");
    return { ok: true };
  } catch (e) {
    console.error("[monedas]", e);
    return { error: "No se pudo asignar la moneda" };
  }
}
