"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const CrearSchema = z.object({
  nombre: z.string().min(2, "Ingresa el nombre"),
  rol: z.string().optional(),
  contenido: z.string().min(10, "El testimonio debe tener al menos 10 caracteres"),
  avatar_url: z.string().url().optional().or(z.literal("")),
  orden: z.coerce.number().int().min(0).default(0),
});

export type CrearState = { ok?: boolean; error?: string };

async function requireStaff() {
  const u = await requireCurrentUser();
  if (u.role !== "admin" && u.role !== "coordinador") throw new Error("FORBIDDEN");
}

async function revalidatePublic() {
  revalidatePath("/admin/contenido/testimonios");
  revalidatePath("/admin/contenido");
  revalidatePath("/");
}

export async function crearTestimonioAction(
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
    await repos.testimonios.create({
      nombre: parsed.data.nombre,
      rol: parsed.data.rol,
      contenido: parsed.data.contenido,
      avatar_url: parsed.data.avatar_url || undefined,
      orden: parsed.data.orden,
    });
    await revalidatePublic();
    return { ok: true };
  } catch (e) {
    console.error("[crearTestimonio]", e);
    return { error: "No se pudo crear el testimonio" };
  }
}

export async function toggleTestimonioActivoAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const activo = formData.get("activo") === "true";
  if (!id) return;
  const repos = await getRepos();
  await repos.testimonios.toggleActivo(id, activo);
  await revalidatePublic();
}

export async function eliminarTestimonioAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const repos = await getRepos();
  await repos.testimonios.remove(id);
  await revalidatePublic();
}
