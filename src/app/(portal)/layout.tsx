import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { IconSprite } from "@/components/ui/IconSprite";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { ROUTES } from "@/lib/constants/routes";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    const user = await requireCurrentUser();

    const subtitle =
      user.role === "alumno_virtual"
        ? `${user.grado ?? ""} · Virtual`
        : user.role === "alumno_presencial"
          ? `${user.grado ?? ""} · Presencial`
          : user.role === "docente"
            ? "Docente"
            : "Administración";

    const initials = `${user.nombres[0] ?? ""}${user.apellidos[0] ?? ""}`.toUpperCase();

    return (
      <>
        <IconSprite />
        <Sidebar
          role={user.role}
          userName={`${user.nombres} ${user.apellidos}`}
          userSubtitle={subtitle}
          userInitials={initials || "U"}
        />
        <main className="min-h-screen pl-0 md:pl-[264px]">
          <div className="px-5 py-6 md:px-8 md:py-8">{children}</div>
        </main>
      </>
    );
  } catch {
    redirect(ROUTES.login);
  }
}
