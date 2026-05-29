import Link from "next/link";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { CrearCursoPanel } from "./_components/CrearCursoPanel";
import { toggleCursoActivoAction } from "./actions";

export const metadata = { title: "Cursos · CMS SMARTER" };

export default async function CursosAdminPage() {
  const repos = await getRepos();

  const [cursos, docentes, programasRaw] = await Promise.all([
    repos.cursos.listAll(),
    repos.usuarios.list({ role: "docente" }),
    repos.supabase.from("programas").select("id, nombre").order("orden"),
  ]);

  const programas = (programasRaw.data ?? []).map((p) => ({
    value: p.id as string,
    label: p.nombre as string,
  }));
  const docenteOpts = docentes.map((d) => ({
    value: d.id,
    label: `${d.apellidos}, ${d.nombres}`,
  }));

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Cursos"
        subtitle={`${cursos.length} curso${cursos.length === 1 ? "" : "s"} en el catálogo.`}
      />

      <div className="mb-5">
        <CrearCursoPanel programas={programas} docentes={docenteOpts} />
      </div>

      {cursos.length === 0 ? (
        <Card>
          <p className="text-center text-muted">
            No hay cursos creados. Empieza creando el primero con el botón de arriba.
          </p>
        </Card>
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-canvas">
                <tr>
                  <Th></Th>
                  <Th>Nombre</Th>
                  <Th>Programa</Th>
                  <Th>Docente</Th>
                  <Th>Estado</Th>
                  <Th className="text-right">Acción</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {cursos.map((c) => {
                  const programaNombre =
                    programas.find((p) => p.value === c.programa_id)?.label ?? "—";
                  const docenteNombre = c.docente_id
                    ? docenteOpts.find((d) => d.value === c.docente_id)?.label ?? "—"
                    : "Sin asignar";
                  return (
                    <tr key={c.id} className="hover:bg-pink-bg/30">
                      <Td>
                        <span
                          className="inline-block h-7 w-7 rounded-lg"
                          style={{ background: c.color }}
                        />
                      </Td>
                      <Td>
                        <div className="font-semibold text-ink">{c.nombre}</div>
                        {c.descripcion && (
                          <div className="text-xs text-muted">{c.descripcion}</div>
                        )}
                      </Td>
                      <Td>{programaNombre}</Td>
                      <Td>{docenteNombre}</Td>
                      <Td>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                            c.activo
                              ? "bg-green-soft text-green"
                              : "bg-red-100 text-red-600"
                          )}
                        >
                          {c.activo ? "Activo" : "Inactivo"}
                        </span>
                      </Td>
                      <Td className="text-right">
                        <div className="inline-flex gap-2">
                          <Link
                            href={`/admin/cursos/${c.id}/alumnos`}
                            className="inline-flex items-center justify-center gap-1 rounded-xl bg-pink-soft px-3 py-2 text-xs font-bold text-pink transition-colors hover:bg-pink hover:text-white"
                          >
                            Gestionar alumnos
                          </Link>
                          <form action={toggleCursoActivoAction} className="inline">
                            <input type="hidden" name="id" value={c.id} />
                            <input type="hidden" name="activo" value={String(c.activo)} />
                            <Button type="submit" variant="ghost" size="sm">
                              {c.activo ? "Desactivar" : "Reactivar"}
                            </Button>
                          </form>
                        </div>
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th
      className={cn(
        "p-4 text-left text-[11px] font-bold uppercase tracking-wider text-muted",
        className
      )}
    >
      {children}
    </th>
  );
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("p-4 align-middle", className)}>{children}</td>;
}
