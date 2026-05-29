import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { canAccess, ROLE_HOME } from "@/lib/constants/roles";
import { ROUTES } from "@/lib/constants/routes";
import type { UserRole } from "@/types/database";

const PUBLIC_PATHS = ["/", "/login", "/api/public", "/api/debug", "/recursos"];

function isPublic(pathname: string) {
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Archivos estáticos y rutas públicas pasan directo
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    /\.(png|jpg|jpeg|svg|gif|webp|ico|css|js|map)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const { response, supabase, user } = await updateSession(request);

  // Rutas públicas no requieren sesión
  if (isPublic(pathname)) {
    // Si ya está logueado y va a /login, mándalo a su home
    if (user && pathname === ROUTES.login) {
      const { data: profile } = await supabase
        .from("usuarios")
        .select("role")
        .eq("id", user.id)
        .single();
      const role = (profile?.role as UserRole | undefined) ?? "alumno_virtual";
      return NextResponse.redirect(new URL(ROLE_HOME[role], request.url));
    }
    return response;
  }

  // Rutas privadas: si no hay sesión → login
  if (!user) {
    const loginUrl = new URL(ROUTES.login, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Obtener el rol del usuario
  const { data: profile } = await supabase
    .from("usuarios")
    .select("role, activo")
    .eq("id", user.id)
    .single();

  if (!profile || !profile.activo) {
    // Sesión sin perfil válido → cerrar sesión y mandar a login
    await supabase.auth.signOut();
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }

  // Validar permiso del rol sobre la ruta
  if (!canAccess(profile.role as UserRole, pathname)) {
    return NextResponse.redirect(new URL(ROLE_HOME[profile.role as UserRole], request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
