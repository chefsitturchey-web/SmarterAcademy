import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export const metadata = { title: "Mis asistencias · Portal SMARTER" };

const ESTADO_LABEL = {
  presente: { label: "Presente", className: "bg-green-soft text-green" },
  tarde: { label: "Tarde", className: "bg-yellow/30 text-orange-600" },
  falta: { label: "Falta", className: "bg-red-100 text-red-600" },
  justificada: { label: "Justificada", className: "bg-blue-soft text-blue" },
} as const;

/**
 * Vista de asistencias. Disponible para alumnos presenciales y virtuales.
 * Los presenciales la tienen como su pantalla principal.
 */
export default async function AsistenciasPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();
  const [resumen, lista] = await Promise.all([
    repos.asistencias.resumen(user.id),
    repos.asistencias.listForAlumno(user.id, 50),
  ]);

  return (
    <div className="max-w-5xl">
      <PageHeader title="Mis asistencias" subtitle="Tu historial de asistencia a clases." />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <SummaryCard label="Total" value={resumen.total} variant="muted" />
        <SummaryCard label="Presentes" value={resumen.presentes} variant="green" />
        <SummaryCard label="Tardanzas" value={resumen.tardes} variant="orange" />
        <SummaryCard label="Faltas" value={resumen.faltas} variant="red" />
      </div>

      <Card>
        <div className="mb-4 flex items-end justify-between">
          <h3 className="font-display text-lg font-semibold">Historial</h3>
          <div className="text-sm">
            <span className="text-muted">Asistencia: </span>
            <strong className="font-display text-pink">{resumen.porcentaje}%</strong>
          </div>
        </div>

        {lista.length === 0 ? (
          <p className="rounded-xl bg-canvas p-6 text-center text-sm text-muted">
            Aún no se han registrado asistencias.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {lista.map((a) => {
              const fecha = new Date(a.clase.fecha_inicio);
              const e = ESTADO_LABEL[a.estado];
              return (
                <li key={a.id} className="flex items-center gap-4 py-3.5">
                  <div className="w-20 text-xs text-muted">
                    {fecha.toLocaleDateString("es-PE", { day: "2-digit", month: "short" })}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate text-sm font-semibold text-ink">{a.clase.curso.nombre} · {a.clase.titulo}</div>
                    {a.observacion && <div className="text-xs text-muted">{a.observacion}</div>}
                  </div>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-bold", e.className)}>
                    {e.label}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  variant,
}: {
  label: string;
  value: number;
  variant: "muted" | "green" | "orange" | "red";
}) {
  const variantClass = {
    muted: "text-ink",
    green: "text-green",
    orange: "text-orange-600",
    red: "text-red-600",
  }[variant];

  return (
    <Card className="p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</div>
      <div className={cn("mt-1 font-display text-3xl font-bold", variantClass)}>{value}</div>
    </Card>
  );
}
