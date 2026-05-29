"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

async function requireStaff() {
  const u = await requireCurrentUser();
  if (u.role !== "admin" && u.role !== "coordinador") throw new Error("FORBIDDEN");
}

const EnrollSchema = z.object({
  curso_id: z.string().uuid(),
  alumno_id: z.string().uuid("Selecciona un alumno"),
});

export type EnrollState = { ok?: boolean; error?: string };

export async function enrollAction(
  _prev: EnrollState,
  formData: FormData
): Promise<EnrollState> {
  await requireStaff();
  const parsed = EnrollSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Datos inválidos" };
  }
  const repos = await getRepos();
  try {
    await repos.inscripciones.enroll(parsed.data.curso_id, parsed.data.alumno_id);
    revalidatePath(`/admin/cursos/${parsed.data.curso_id}/alumnos`);
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Error desconocido";
    // Duplicado: unique constraint (alumno_id, curso_id)
    if (msg.includes("duplicate")) {
      return { error: "El alumno ya estaba inscrito en este curso." };
    }
    console.error("[enroll]", e);
    return { error: "No se pudo matricular al alumno" };
  }
}

export async function unenrollAction(formData: FormData) {
  await requireStaff();
  const inscripcionId = String(formData.get("inscripcion_id") ?? "");
  const cursoId = String(formData.get("curso_id") ?? "");
  if (!inscripcionId) return;
  const repos = await getRepos();
  await repos.inscripciones.unenroll(inscripcionId);
  revalidatePath(`/admin/cursos/${cursoId}/alumnos`);
}

export async function toggleInscripcionActivoAction(formData: FormData) {
  await requireStaff();
  const inscripcionId = String(formData.get("inscripcion_id") ?? "");
  const activo = formData.get("activo") === "true";
  const cursoId = String(formData.get("curso_id") ?? "");
  if (!inscripcionId) return;
  const repos = await getRepos();
  await repos.inscripciones.toggleActivo(inscripcionId, activo);
  revalidatePath(`/admin/cursos/${cursoId}/alumnos`);
}
