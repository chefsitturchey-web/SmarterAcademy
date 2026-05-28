import { createClient } from "@/lib/supabase/server";
import type { Usuario } from "@/types/database";

/**
 * Devuelve el perfil del usuario autenticado o null.
 * Usar en Server Components / Server Actions.
 */
export async function getCurrentUser(): Promise<Usuario | null> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", user.id)
    .single<Usuario>();

  if (error) return null;
  return data;
}

/**
 * Variante que lanza si no hay usuario. Útil cuando el middleware
 * ya garantiza que la ruta es privada y el código asume sesión.
 */
export async function requireCurrentUser(): Promise<Usuario> {
  const user = await getCurrentUser();
  if (!user) throw new Error("UNAUTHENTICATED");
  return user;
}
