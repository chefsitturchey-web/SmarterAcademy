import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { IconSprite } from "@/components/ui/IconSprite";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { ROUTES } from "@/lib/constants/routes";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  try {
    const user = await requireCurrentUser();
    if (user.role !== "admin" && user.role !== "coordinador") redirect(ROUTES.login);

    const initials = `${user.nombres[0] ?? ""}${user.apellidos[0] ?? ""}`.toUpperCase();
    return (
      <>
        <IconSprite />
        <Sidebar
          role={user.role}
          userName={`${user.nombres} ${user.apellidos}`}
          userSubtitle={user.role === "admin" ? "Administrador" : "Coordinador"}
          userInitials={initials || "A"}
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
