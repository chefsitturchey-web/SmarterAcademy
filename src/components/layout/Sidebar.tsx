"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { Icon, type IconName } from "@/components/ui/IconSprite";
import { ROUTES } from "@/lib/constants/routes";
import type { UserRole } from "@/types/database";
import { logoutAction } from "@/lib/auth/logoutAction";

interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  badge?: boolean;
}

/** Define qué items mostrar en el sidebar según el rol. */
function getNavForRole(role: UserRole): { primary: NavItem[]; secondary: NavItem[] } {
  if (role === "alumno_presencial") {
    return {
      primary: [
        { href: ROUTES.asistencias, label: "Mis asistencias", icon: "i-check" },
        { href: ROUTES.recomendaciones, label: "Recomendaciones", icon: "i-spark" },
      ],
      secondary: [{ href: ROUTES.perfil, label: "Mi perfil", icon: "i-gear" }],
    };
  }
  if (role === "docente") {
    return {
      primary: [
        { href: ROUTES.docente, label: "Inicio", icon: "i-home" },
        { href: ROUTES.docenteAlumnos, label: "Mis alumnos", icon: "i-user" },
        { href: ROUTES.docenteAsistencia, label: "Asistencia", icon: "i-check" },
        { href: ROUTES.docenteMonedas, label: "Monedas SMARTER", icon: "i-trophy" },
        { href: ROUTES.docenteRecomendaciones, label: "Recomendaciones", icon: "i-spark" },
      ],
      secondary: [
        { href: ROUTES.mensajes, label: "Mensajes", icon: "i-chat", badge: true },
        { href: ROUTES.perfil, label: "Mi perfil", icon: "i-gear" },
      ],
    };
  }
  if (role === "admin" || role === "coordinador") {
    return {
      primary: [
        { href: ROUTES.admin, label: "Inicio", icon: "i-home" },
        { href: ROUTES.adminUsuarios, label: "Usuarios", icon: "i-user" },
        { href: ROUTES.adminCursos, label: "Cursos", icon: "i-book" },
        { href: ROUTES.adminConsultas, label: "Consultas", icon: "i-bell", badge: true },
        { href: ROUTES.adminContenido, label: "Contenido CMS", icon: "i-folder" },
      ],
      secondary: [{ href: ROUTES.perfil, label: "Mi perfil", icon: "i-gear" }],
    };
  }
  // alumno_virtual (default)
  return {
    primary: [
      { href: ROUTES.portal, label: "Inicio", icon: "i-home" },
      { href: ROUTES.cursos, label: "Mis cursos", icon: "i-book" },
      { href: ROUTES.horario, label: "Mi horario", icon: "i-calendar" },
      { href: ROUTES.banco, label: "Banco SMARTER", icon: "i-trophy" },
    ],
    secondary: [
      { href: ROUTES.mensajes, label: "Mensajes", icon: "i-chat", badge: true },
      { href: ROUTES.perfil, label: "Mi perfil", icon: "i-gear" },
    ],
  };
}

export function Sidebar({
  role,
  userName,
  userSubtitle,
  userInitials,
}: {
  role: UserRole;
  userName: string;
  userSubtitle: string;
  userInitials: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = getNavForRole(role);

  return (
    <>
      {/* Backdrop mobile */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
      />

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen w-[264px] flex-col bg-white p-4 transition-transform md:translate-x-0",
          "border-r border-border",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <Link href={ROUTES.home} className="mb-8 inline-block px-2 py-1">
          <Image
            src="/recursos/logo.png"
            alt="Academia SMARTER"
            width={140}
            height={56}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <NavSection label="Menú" items={nav.primary} active={pathname} onNavigate={() => setOpen(false)} />
        <NavSection label="Otros" items={nav.secondary} active={pathname} onNavigate={() => setOpen(false)} className="mt-2" />

        <div className="mt-auto">
          <UserCard name={userName} subtitle={userSubtitle} initials={userInitials} />
          <form action={logoutAction}>
            <button
              type="submit"
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted transition-colors hover:bg-pink-soft hover:text-pink"
            >
              <Icon name="i-logout" className="h-5 w-5" />
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      {/* Botón flotante mobile */}
      <button
        className="fixed left-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-border bg-white shadow-sm md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Abrir menú"
      >
        <Icon name="i-menu" />
      </button>
    </>
  );
}

function NavSection({
  label,
  items,
  active,
  onNavigate,
  className,
}: {
  label: string;
  items: NavItem[];
  active: string;
  onNavigate: () => void;
  className?: string;
}) {
  return (
    <div className={cn("mb-6", className)}>
      <div className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-muted-light">
        {label}
      </div>
      <ul className="flex flex-col gap-0.5">
        {items.map((it) => {
          const isActive = active === it.href || active.startsWith(it.href + "/");
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                onClick={onNavigate}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  isActive
                    ? "bg-gradient-to-br from-pink to-pink-light font-semibold text-white shadow-md"
                    : "text-muted hover:bg-pink-soft hover:text-pink"
                )}
              >
                <Icon name={it.icon} className="h-5 w-5" />
                {it.label}
                {it.badge && (
                  <span
                    className={cn(
                      "absolute right-3 h-2 w-2 rounded-full",
                      isActive ? "bg-white" : "bg-pink"
                    )}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function UserCard({ name, subtitle, initials }: { name: string; subtitle: string; initials: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-pink-bg to-blue-soft p-3">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-blue font-display text-base font-bold text-white">
        {initials}
      </div>
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-ink">{name}</div>
        <div className="truncate text-[11.5px] text-muted">{subtitle}</div>
      </div>
    </div>
  );
}
