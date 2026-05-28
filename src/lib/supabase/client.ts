/**
 * Cliente Supabase para uso en componentes "use client".
 * Lee la sesión desde cookies via @supabase/ssr.
 */
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
