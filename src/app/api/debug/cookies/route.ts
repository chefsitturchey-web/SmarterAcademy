/**
 * Diagnóstico: muestra las cookies que ve el servidor.
 * Esperamos ver al menos 1 cookie que empiece con `sb-` después
 * de loguearse (es el token de Supabase Auth).
 */
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const store = await cookies();
  const all = store.getAll();

  return NextResponse.json({
    total_cookies: all.length,
    nombres: all.map((c) => c.name),
    supabase_cookies: all.filter((c) => c.name.startsWith("sb-")).map((c) => ({
      name: c.name,
      // Mostramos solo los primeros caracteres para no exponer el token completo
      value_preview: c.value.slice(0, 40) + (c.value.length > 40 ? "..." : ""),
      value_length: c.value.length,
    })),
    hint:
      all.filter((c) => c.name.startsWith("sb-")).length === 0
        ? "No hay cookies sb-*. La sesión nunca se persistió. Probable problema en signInWithPassword o en el manejo de cookies."
        : "Hay cookies sb-*. La sesión sí se guardó. El problema está en cómo el server las usa.",
  });
}
