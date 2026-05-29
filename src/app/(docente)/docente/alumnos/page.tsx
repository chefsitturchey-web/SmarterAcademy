import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";

export const metadata = { title: "Mis alumnos · Docente" };

function pctTone(pct: number | null): string {
  if (pct === null) return "text-muted";
  if (pct >= 80) return "text-green";
  if (pct >= 60) return "text-blue";
  if (pct >= 40) return "text-orange-600";
  return "text-red-600";
}

export default async function AlumnosDocentePage() {
  const docente = await requireCurrentUser();
  const repos = await getRepos();
  const filas = await repos.usuarios.listAlumnosConStatsDelDocente(docente.id);

  // Resumen agregado
  const totalAlumnos = filas.length;
  const promedioAsistencia =
    filas.filter((f) => f.asistencia_pct !== null).reduce((a, f) => a + (f.asistencia_pct ?? 0), 0) /
    Math.max(1, filas.filter((f) => f.asistencia_pct !== null).length);
  const promedioAuto =
    filas.filter((f) => f.autoeval_pct !== null).reduce((a, f) => a + (f.autoeval_pct ?? 0), 0) /
    Math.max(1, filas.filter((f) => f.autoeval_pct !== null).length);
  const totalMonedas = filas.reduce((a, f) => a + f.monedas_recibidas, 0);

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Mis alumnos"
        subtitle={`${totalAlumnos} alumno${totalAlumnos === 1 ? "" : "s"} en tus cursos.`}
      />

      {/* Resumen */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Card>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">Total alumnos</div>
          <div className="mt-1 font-display text-3xl font-bold text-ink">{totalAlumnos}</div>
        </Card>
        <Card>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">Asistencia promedio</div>
          <div className={cn("mt-1 font-display text-3xl font-bold", pctTone(Math.round(promedioAsistencia)))}>
            {totalAlumnos > 0 ? `${Math.round(promedioAsistencia)}%` : "—"}
          </div>
        </Card>
        <Card>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">Autoeval promedio</div>
          <div className={cn("mt-1 font-display text-3xl font-bold", pctTone(Math.round(promedioAuto)))}>
            {totalAlumnos > 0 ? `${Math.round(promedioAuto)}%` : "—"}
          </div>
        </Card>
        <Card>
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">Monedas entregadas</div>
          <div className="mt-1 font-display text-3xl font-bold text-pink">{totalMonedas}</div>
        </Card>
      </div>

      {filas.length === 0 ? (
        <Card>
          <p className="py-8 text-center text-muted">
            Aún no tienes alumnos asignados. Pídele al coordinador que matricule alumnos a tus cursos.
          </p>
        </Card>
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-canvas">
                <tr>
                  <Th>Alumno</Th>
                  <Th>Cursos</Th>
                  <Th className="text-center">Asistencia</Th>
                  <Th className="text-center">Autoeval.</Th>
                  <Th className="text-center">Monedas</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filas.map((f) => {
                  const initials = `${f.alumno.nombres[0] ?? ""}${f.alumno.apellidos[0] ?? ""}`.toUpperCase();
                  return (
                    <tr key={f.alumno.id} className="hover:bg-pink-bg/30">
                      <Td>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-blue font-display text-sm font-bold text-white">
                            {initials}
                          </div>
                          <div>
                            <div className="font-semibold text-ink">
                              {f.alumno.apellidos}, {f.alumno.nombres}
                            </div>
                            <div className="text-xs text-muted">
                              {f.alumno.grado ?? "—"}
                              {" · "}
                              {f.alumno.role === "alumno_virtual" ? "Virtual" : "Presencial"}
                            </div>
                          </div>
                        </div>
                      </Td>
                      <Td>
                        <div className="flex flex-wrap gap-1.5">
                          {f.cursos.map((c) => (
                            <span
                              key={c.id}
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-white"
                              style={{ background: c.color }}
                            >
                              {c.nombre}
                            </span>
                          ))}
                        </div>
                      </Td>
                      <Td className="text-center">
                        <div className={cn("font-display text-lg font-bold", pctTone(f.asistencia_pct))}>
                          {f.asistencia_pct !== null ? `${f.asistencia_pct}%` : "—"}
                        </div>
                        <div className="text-[10px] text-muted">
                          {f.asistencia_total} clase{f.asistencia_total === 1 ? "" : "s"}
                        </div>
                      </Td>
                      <Td className="text-center">
                        <div className={cn("font-display text-lg font-bold", pctTone(f.autoeval_pct))}>
                          {f.autoeval_pct !== null ? `${f.autoeval_pct}%` : "—"}
                        </div>
                        <div className="text-[10px] text-muted">
                          {f.autoeval_count} evaluación{f.autoeval_count === 1 ? "" : "es"}
                        </div>
                      </Td>
                      <Td className="text-center">
                        <span className="inline-flex items-center gap-1 rounded-full bg-pink-soft px-2.5 py-1 text-sm font-bold text-pink">
                          <Icon name="i-trophy" className="h-3.5 w-3.5" />
                          {f.monedas_recibidas}
                        </span>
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
    <th className={cn("p-4 text-left text-[11px] font-bold uppercase tracking-wider text-muted", className)}>
      {children}
    </th>
  );
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("p-4 align-middle", className)}>{children}</td>;
}
