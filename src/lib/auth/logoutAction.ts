"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ROUTES } from "@/lib/constants/routes";

/**
 * Server Action de logout.
 *
 * Server Actions manejan mejor la persistencia de cookies que los
 * Route Handlers en Next 15 (el Route Handler anterior dejaba las
 * cookies sin limpiar y el middleware re-redirigía al portal,
 * dando la impresión de que solo recargaba la página).
 */
export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(ROUTES.login);
}
