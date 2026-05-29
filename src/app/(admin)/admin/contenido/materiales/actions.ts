"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const CrearSchema = z.object({
  titulo: z.string().min(3, "Título demasiado corto"),
  descripcion: z.string().optional(),
  url_archivo: z.string().url("Debe ser una URL válida"),
  grado: z.string().optional(),
  paginas: z.coerce.number().int().min(1).max(2000).optional().or(z.literal("").transform(() => undefined)),
  orden: z.coerce.number().int().min(0).default(0),
});

export type CrearState = { ok?: boolean; error?: string };

async function requireStaff() {
  const u = await requireCurrentUser();
  if (u.role !== "admin" && u.role !== "coordinador") throw new Error("FORBIDDEN");
}

async function revalidatePublic() {
  revalidatePath("/admin/contenido/materiales");
  revalidatePath("/admin/contenido");
  revalidatePath("/");
}

export async function crearMaterialAction(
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
    await repos.materialesPublicos.create({
      titulo: parsed.data.titulo,
      descripcion: parsed.data.descripcion,
      url_archivo: parsed.data.url_archivo,
      grado: parsed.data.grado,
      paginas: parsed.data.paginas,
      orden: parsed.data.orden,
    });
    await revalidatePublic();
    return { ok: true };
  } catch (e) {
    console.error("[crearMaterial]", e);
    return { error: "No se pudo crear el material" };
  }
}

export async function toggleMaterialActivoAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const activo = formData.get("activo") === "true";
  if (!id) return;
  const repos = await getRepos();
  await repos.materialesPublicos.toggleActivo(id, activo);
  await revalidatePublic();
}

export async function eliminarMaterialAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const repos = await getRepos();
  await repos.materialesPublicos.remove(id);
  await revalidatePublic();
}
