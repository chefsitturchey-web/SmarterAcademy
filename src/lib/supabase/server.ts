/**
 * Cliente Supabase para Server Components, Server Actions y Route Handlers.
 * La sesión se obtiene de las cookies del request.
 */
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // `setAll` no se puede llamar desde un Server Component.
            // El middleware refresca la sesión; aquí lo ignoramos.
          }
        },
      },
    }
  );
}
