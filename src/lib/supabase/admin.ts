/**
 * Cliente Supabase con SERVICE ROLE KEY.
 *
 * USO EXCLUSIVO server-side y solo para operaciones administrativas
 * (crear usuarios en auth.users desde el CMS, por ejemplo). Bypassa
 * RLS por completo, así que cada caller DEBE validar manualmente que
 * el usuario actual tenga rol admin/coordinador antes de invocarlo.
 *
 * NUNCA importar este archivo desde un componente "use client".
 */
import { createClient } from "@supabase/supabase-js";

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase admin client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
