"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { createAdminClient } from "@/lib/supabase/admin";

const CrearUsuarioSchema = z.object({
  nombres: z.string().min(2, "Ingresa los nombres"),
  apellidos: z.string().min(2, "Ingresa los apellidos"),
  email: z.string().email("Correo inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  role: z.enum(["alumno_virtual", "alumno_presencial", "docente", "coordinador", "admin"]),
  grado: z.string().optional(),
  telefono: z.string().optional(),
});

export type CrearUsuarioState = { ok?: boolean; error?: string };

async function requireStaff() {
  const user = await requireCurrentUser();
  if (user.role !== "admin" && user.role !== "coordinador") {
    throw new Error("FORBIDDEN");
  }
  return user;
}

/**
 * Crea el usuario en auth.users con metadata. El trigger
 * `handle_new_user` (migration 0003) se encarga de crear
 * automáticamente la fila correspondiente en public.usuarios con el
 * mismo UUID, role, nombres, apellidos, grado y telefono.
 */
export async function crearUsuarioAction(
  _prev: CrearUsuarioState,
  formData: FormData
): Promise<CrearUsuarioState> {
  await requireStaff();

  const parsed = CrearUsuarioSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Revisa los datos" };
  }
  const { email, password, role, nombres, apellidos, grado, telefono } = parsed.data;

  const admin = createAdminClient();
  const { error: createErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      nombres,
      apellidos,
      role,
      grado: grado ?? "",
      telefono: telefono ?? "",
    },
  });
  if (createErr) {
    return { error: createErr.message };
  }

  revalidatePath("/admin/usuarios");
  return { ok: true };
}

export async function toggleActivoAction(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id") ?? "");
  const activo = formData.get("activo") === "true";
  if (!id) return;
  const repos = await getRepos();
  await repos.usuarios.setActivo(id, !activo);
  revalidatePath("/admin/usuarios");
}
