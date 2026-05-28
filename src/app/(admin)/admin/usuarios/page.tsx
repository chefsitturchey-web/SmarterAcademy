import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import type { UserRole } from "@/types/database";
import { CrearUsuarioForm } from "./_components/CrearUsuarioForm";
import { toggleActivoAction } from "./actions";

export const metadata = { title: "Usuarios · CMS SMARTER" };

const ROLE_LABEL: Record<UserRole, { label: string; className: string }> = {
  alumno_virtual: { label: "Alumno · Virtual", className: "bg-pink-soft text-pink" },
  alumno_presencial: { label: "Alumno · Presencial", className: "bg-blue-soft text-blue" },
  docente: { label: "Docente", className: "bg-purple-soft text-purple" },
  coordinador: { label: "Coordinador", className: "bg-yellow/30 text-orange-700" },
  admin: { label: "Admin", className: "bg-ink text-white" },
};

export default async function UsuariosPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: UserRole; search?: string }>;
}) {
  const params = await searchParams;
  const repos = await getRepos();
  const usuarios = await repos.usuarios.list({
    role: params.role,
    search: params.search,
  });

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Gestión de usuarios"
        subtitle={`${usuarios.length} usuario${usuarios.length === 1 ? "" : "s"} en el sistema.`}
        action={null}
      />

      <div className="mb-5">
        <CrearUsuarioForm />
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-canvas">
              <tr>
                <Th>Nombre</Th>
                <Th>Correo</Th>
                <Th>Rol</Th>
                <Th>Grado</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acción</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-muted">
                    No hay usuarios para mostrar.
                  </td>
                </tr>
              ) : (
                usuarios.map((u) => {
                  const r = ROLE_LABEL[u.role];
                  return (
                    <tr key={u.id} className="hover:bg-pink-bg/30">
                      <Td>
                        <div className="font-semibold text-ink">{u.nombres} {u.apellidos}</div>
                      </Td>
                      <Td>
                        <div className="text-xs text-muted">{u.email}</div>
                      </Td>
                      <Td>
                        <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-bold", r.className)}>
                          {r.label}
                        </span>
                      </Td>
                      <Td>{u.grado ?? "—"}</Td>
                      <Td>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                            u.activo ? "bg-green-soft text-green" : "bg-red-100 text-red-600"
                          )}
                        >
                          {u.activo ? "Activo" : "Inactivo"}
                        </span>
                      </Td>
                      <Td className="text-right">
                        <form action={toggleActivoAction} className="inline">
                          <input type="hidden" name="id" value={u.id} />
                          <input type="hidden" name="activo" value={String(u.activo)} />
                          <Button type="submit" variant="ghost" size="sm">
                            {u.activo ? "Desactivar" : "Reactivar"}
                          </Button>
                        </form>
                      </Td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={cn("p-4 text-left text-[11px] font-bold uppercase tracking-wider text-muted", className)}>
      {children}
    </th>
  );
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("p-4 align-middle", className)}>{children}</td>;
}
