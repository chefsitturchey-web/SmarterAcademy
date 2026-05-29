"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const CrearSchema = z.object({
  nombre: z.string().min(3, "Nombre demasiado corto"),
  descripcion: z.string().optional(),
  target_grado: z.string().optional(),
  modalidad: z.enum(["virtual", "presencial", "ambas"]),
  orden: z.coerce.number().int().min(0).default(0),
});

export type CrearState = { ok?: boolean; error?: string };

async function requireStaff() {
  const u = await requireCurrentUser();
  if (u.role !== "admin" && u.role !== "coordinador") throw new Error("FORBIDDEN");
}

async function revalidatePublic() {
  revalidatePath("/admin/contenido/programas");
  revalidatePath("/admin/contenido");
  revalidatePath("/"); // landing pública
}

export async function crearProgramaAction(
  _prev: CrearState,
  formData: FormData
): Promise<CrearState> {
  await requireStaff();
  const parsed = CrearSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Datos inválidos" };
  }
  const repos = await getRepos();
  try {
    await repos.programas.create(parsed.data);
    await revalidatePublic();
    return { ok: true };
  } catch (e) {
    console.error("[crearPrograma]", e);
    return { error: "No se pudo crear el programa" };
  }
}

export async function toggleProgramaActivoAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const activo = formData.get("activo") === "true";
  if (!id) return;
  const repos = await getRepos();
  await repos.programas.toggleActivo(id, activo);
  await revalidatePublic();
}

export async function eliminarProgramaAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const repos = await getRepos();
  await repos.programas.remove(id);
  await revalidatePublic();
}
