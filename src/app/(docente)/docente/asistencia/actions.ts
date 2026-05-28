"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import type { AsistenciaEstado } from "@/types/database";

const RegistroSchema = z.object({
  clase_id: z.string().uuid(),
  alumno_id: z.string().uuid(),
  estado: z.enum(["presente", "tarde", "falta", "justificada"]),
  observacion: z.string().optional(),
});

export type RegistroState = { ok?: boolean; error?: string; updated?: string };

export async function registrarAsistenciaAction(
  _prev: RegistroState,
  formData: FormData
): Promise<RegistroState> {
  const user = await requireCurrentUser();
  if (user.role !== "docente" && user.role !== "admin" && user.role !== "coordinador") {
    return { error: "FORBIDDEN" };
  }

  const parsed = RegistroSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Datos inválidos" };
  }

  const repos = await getRepos();
  try {
    await repos.asistencias.registrar({
      claseId: parsed.data.clase_id,
      alumnoId: parsed.data.alumno_id,
      estado: parsed.data.estado as AsistenciaEstado,
      observacion: parsed.data.observacion,
      registradoPor: user.id,
    });
    revalidatePath("/docente/asistencia");
    return { ok: true, updated: parsed.data.alumno_id };
  } catch (e) {
    console.error("[asistencia]", e);
    return { error: "No se pudo registrar la asistencia" };
  }
}
