/**
 * Ruta de diagnóstico de la sesión. Devuelve el estado del auth y
 * del perfil tal cual los ve el servidor con las cookies actuales.
 *
 * Útil para depurar bugs de redirect loop al login. NO incluir en
 * producción (eventualmente borrar este archivo).
 */
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user }, error: userErr } = await supabase.auth.getUser();

  if (userErr || !user) {
    return NextResponse.json({
      step: "auth",
      ok: false,
      error: userErr?.message ?? "no user",
      hint: "No hay sesión válida en las cookies. Verifica que el login haya seteado cookies sb-*.",
    });
  }

  const { data: profile, error: profErr } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", user.id)
    .single();

  return NextResponse.json({
    step: "profile",
    auth_user_id: user.id,
    auth_email: user.email,
    profile_ok: !!profile,
    profile_error: profErr?.message ?? null,
    profile_code: profErr?.code ?? null,
    profile,
  });
}
