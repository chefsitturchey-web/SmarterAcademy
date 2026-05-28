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
 * Crea el usuario en auth.users (via service role) y luego inserta el
 * perfil en public.usuarios. Las dos partes deben tener el mismo UUID.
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
  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { nombres, apellidos, role },
  });
  if (createErr || !created.user) {
    return { error: createErr?.message ?? "No se pudo crear el usuario" };
  }

  const repos = await getRepos();
  try {
    await repos.usuarios.insertProfile({
      id: created.user.id,
      email,
      nombres,
      apellidos,
      role,
      grado,
      telefono,
    });
  } catch (e) {
    // Rollback: eliminar el auth.user si falla el perfil
    await admin.auth.admin.deleteUser(created.user.id);
    console.error("[crearUsuario] profile insert failed", e);
    return { error: "No se pudo guardar el perfil. Reintenta." };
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
