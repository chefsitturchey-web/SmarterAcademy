"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { ROLE_HOME } from "@/lib/constants/roles";
import { ROUTES } from "@/lib/constants/routes";
import type { UserRole } from "@/types/database";

const LoginSchema = z.object({
  email: z.string().email("Ingresa un correo válido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  next: z.string().optional(),
});

export type LoginState = {
  error?: string;
  fields?: { email?: string; password?: string };
};

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next") ?? undefined,
  });

  if (!parsed.success) {
    const errs = parsed.error.flatten().fieldErrors;
    return {
      error: errs.email?.[0] ?? errs.password?.[0] ?? "Datos inválidos",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return { error: "Correo o contraseña incorrectos." };
  }

  // Obtener rol para redirigir al home apropiado
  const { data: profile } = await supabase
    .from("usuarios")
    .select("role")
    .eq("id", data.user.id)
    .single<{ role: UserRole }>();

  const target = parsed.data.next || ROLE_HOME[profile?.role ?? "alumno_virtual"];
  redirect(target);
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(ROUTES.login);
}
