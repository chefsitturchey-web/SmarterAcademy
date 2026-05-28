"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";

const CrearCursoSchema = z.object({
  nombre: z.string().min(3, "Nombre demasiado corto"),
  descripcion: z.string().optional(),
  programa_id: z.string().uuid().optional().or(z.literal("")),
  docente_id: z.string().uuid().optional().or(z.literal("")),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional().or(z.literal("")),
});

export type CrearCursoState = { ok?: boolean; error?: string };

async function requireStaff() {
  const u = await requireCurrentUser();
  if (u.role !== "admin" && u.role !== "coordinador") throw new Error("FORBIDDEN");
  return u;
}

export async function crearCursoAction(
  _prev: CrearCursoState,
  formData: FormData
): Promise<CrearCursoState> {
  await requireStaff();
  const parsed = CrearCursoSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Datos inválidos" };
  }
  const repos = await getRepos();
  try {
    await repos.cursos.create({
      nombre: parsed.data.nombre,
      descripcion: parsed.data.descripcion,
      programaId: parsed.data.programa_id || undefined,
      docenteId: parsed.data.docente_id || undefined,
      color: parsed.data.color || undefined,
    });
    revalidatePath("/admin/cursos");
    return { ok: true };
  } catch (e) {
    console.error("[crearCurso]", e);
    return { error: "No se pudo crear el curso" };
  }
}

const EditarCursoSchema = z.object({
  id: z.string().uuid(),
  nombre: z.string().min(3),
  descripcion: z.string().optional(),
  programa_id: z.string().uuid().optional().or(z.literal("")),
  docente_id: z.string().uuid().optional().or(z.literal("")),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional().or(z.literal("")),
});

export async function editarCursoAction(
  _prev: CrearCursoState,
  formData: FormData
): Promise<CrearCursoState> {
  await requireStaff();
  const parsed = EditarCursoSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Datos inválidos" };
  const repos = await getRepos();
  try {
    await repos.cursos.update(parsed.data.id, {
      nombre: parsed.data.nombre,
      descripcion: parsed.data.descripcion || null,
      programa_id: parsed.data.programa_id || null,
      docente_id: parsed.data.docente_id || null,
      color: parsed.data.color || undefined,
    });
    revalidatePath("/admin/cursos");
    return { ok: true };
  } catch (e) {
    console.error("[editarCurso]", e);
    return { error: "No se pudo guardar" };
  }
}

export async function toggleCursoActivoAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const activo = formData.get("activo") === "true";
  if (!id) return;
  const repos = await getRepos();
  await repos.cursos.update(id, { activo: !activo });
  revalidatePath("/admin/cursos");
}
