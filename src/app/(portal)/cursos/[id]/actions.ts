"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const AutoevalSchema = z.object({
  clase_id: z.string().uuid(),
  porcentaje: z.coerce.number().int().min(0).max(100),
  comentario: z.string().optional(),
});

export type AutoevalState = { ok?: boolean; error?: string };

export async function registrarAutoevalAction(
  _prev: AutoevalState,
  formData: FormData
): Promise<AutoevalState> {
  const user = await requireCurrentUser();
  if (user.role !== "alumno_virtual" && user.role !== "alumno_presencial") {
    return { error: "Solo los alumnos pueden registrar autoevaluación" };
  }

  const parsed = AutoevalSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Datos inválidos" };

  const repos = await getRepos();
  try {
    await repos.autoevaluaciones.registrar({
      alumnoId: user.id,
      claseId: parsed.data.clase_id,
      porcentaje: parsed.data.porcentaje,
      comentario: parsed.data.comentario,
    });
    revalidatePath("/cursos");
    return { ok: true };
  } catch (e) {
    console.error("[autoeval]", e);
    return { error: "No se pudo guardar la autoevaluación" };
  }
}
