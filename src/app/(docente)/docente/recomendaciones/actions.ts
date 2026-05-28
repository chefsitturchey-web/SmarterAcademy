"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const RecomendacionSchema = z.object({
  alumno_id: z.string().uuid("Selecciona un alumno"),
  curso_id: z.string().uuid().optional().or(z.literal("")),
  semana_inicio: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Selecciona la semana"),
  contenido: z.string().min(10, "La recomendación debe tener al menos 10 caracteres"),
});

export type RecomendacionState = { ok?: boolean; error?: string };

export async function publicarRecomendacionAction(
  _prev: RecomendacionState,
  formData: FormData
): Promise<RecomendacionState> {
  const user = await requireCurrentUser();
  if (user.role !== "docente" && user.role !== "admin" && user.role !== "coordinador") {
    return { error: "FORBIDDEN" };
  }

  const parsed = RecomendacionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Datos inválidos" };
  }

  const repos = await getRepos();
  try {
    await repos.recomendaciones.create({
      alumnoId: parsed.data.alumno_id,
      docenteId: user.id,
      cursoId: parsed.data.curso_id || undefined,
      semanaInicio: parsed.data.semana_inicio,
      contenido: parsed.data.contenido,
    });
    revalidatePath("/docente/recomendaciones");
    return { ok: true };
  } catch (e) {
    console.error("[recomendacion]", e);
    return { error: "No se pudo publicar la recomendación" };
  }
}
