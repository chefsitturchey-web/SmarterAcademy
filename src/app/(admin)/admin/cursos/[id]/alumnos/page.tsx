import Link from "next/link";
import { notFound } from "next/navigation";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";
import { MatricularForm } from "./_components/MatricularForm";
import { unenrollAction, toggleInscripcionActivoAction } from "./actions";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const repos = await getRepos();
  const c = await repos.cursos.getById(id);
  return { title: c ? `Matrículas · ${c.nombre}` : "Curso no encontrado" };
}

export default async function GestionAlumnosPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const repos = await getRepos();
  const curso = await repos.cursos.getById(id);
  if (!curso) notFound();

  const [inscritos, todosAlumnos] = await Promise.all([
    repos.inscripciones.listByCurso(id),
    repos.usuarios.list({ activo: true }),
  ]);

  // Solo alumnos (virtual o presencial) NO inscritos todavía
  const inscritosIds = new Set(inscritos.map((i) => i.alumno.id));
  const candidatos = todosAlumnos
    .filter(
      (u) =>
        (u.role === "alumno_virtual" || u.role === "alumno_presencial") &&
        !inscritosIds.has(u.id)
    )
    .map((u) => ({
      id: u.id,
      nombre: `${u.apellidos}, ${u.nombres}`,
      rolLabel: u.role === "alumno_virtual" ? "Virtual" : "Presencial",
    }));

  return (
    <div className="max-w-5xl">
      <div className="mb-3 text-sm">
        <Link href="/admin/cursos" className="text-pink hover:underline">
          ← Volver a cursos
        </Link>
      </div>

      <PageHeader
        title={`Matrículas · ${curso.nombre}`}
        subtitle={`${inscritos.length} alumno${inscritos.length === 1 ? "" : "s"} matriculado${inscritos.length === 1 ? "" : "s"}.`}
      />

      <Card className="mb-6">
        <h3 className="mb-4 font-display text-lg font-semibold">Matricular nuevo alumno</h3>
        <MatricularForm cursoId={id} candidatos={candidatos} />
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="border-b border-border bg-canvas px-5 py-4">
          <h3 className="font-display text-lg font-semibold">Alumnos matriculados</h3>
        </div>
        {inscritos.length === 0 ? (
          <p className="px-5 py-8 text-center text-muted">
            Aún no hay alumnos matriculados en este curso.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-canvas">
              <tr>
                <Th>Alumno</Th>
                <Th>Modalidad</Th>
                <Th>Desde</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acción</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inscritos.map((insc) => {
                const a = insc.alumno;
                const initials = `${a.nombres[0] ?? ""}${a.apellidos[0] ?? ""}`.toUpperCase();
                return (
                  <tr key={insc.inscripcion_id} className="hover:bg-pink-bg/30">
                    <Td>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-blue font-display text-sm font-bold text-white">
                          {initials}
                        </div>
                        <div>
                          <div className="font-semibold text-ink">
                            {a.apellidos}, {a.nombres}
                          </div>
                          <div className="text-xs text-muted">{a.email}</div>
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                          a.role === "alumno_virtual"
                            ? "bg-pink-soft text-pink"
                            : "bg-blue-soft text-blue"
                        )}
                      >
                        {a.role === "alumno_virtual" ? "Virtual" : "Presencial"}
                      </span>
                    </Td>
                    <Td className="text-xs text-muted">
                      {new Date(insc.fecha_inicio).toLocaleDateString("es-PE", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </Td>
                    <Td>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                          insc.activo
                            ? "bg-green-soft text-green"
                            : "bg-red-100 text-red-600"
                        )}
                      >
                        {insc.activo ? "Activo" : "Pausado"}
                      </span>
                    </Td>
                    <Td className="text-right">
                      <div className="inline-flex gap-2">
                        <form action={toggleInscripcionActivoAction} className="inline">
                          <input type="hidden" name="inscripcion_id" value={insc.inscripcion_id} />
                          <input type="hidden" name="activo" value={String(insc.activo)} />
                          <input type="hidden" name="curso_id" value={id} />
                          <Button type="submit" variant="ghost" size="sm">
                            {insc.activo ? "Pausar" : "Reactivar"}
                          </Button>
                        </form>
                        <form action={unenrollAction} className="inline">
                          <input type="hidden" name="inscripcion_id" value={insc.inscripcion_id} />
                          <input type="hidden" name="curso_id" value={id} />
                          <Button type="submit" variant="ghost" size="sm">
                            <Icon name="i-close" className="h-3.5 w-3.5" />
                            Remover
                          </Button>
                        </form>
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

function Th({ children, className }: { children: React.ReactNode; className?: string }) {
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
