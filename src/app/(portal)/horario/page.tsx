import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Mi horario · Portal SMARTER" };

/**
 * Vista semanal del horario.
 * TODO: cargar `clases` del alumno para la semana actual y renderizar
 * el grid (ver prototipo horario.html para la estructura visual).
 */
export default function HorarioPage() {
  return (
    <div className="max-w-7xl">
      <PageHeader title="Mi horario" subtitle="Tus clases programadas y exámenes próximos." />
      <Card>
        <p className="text-muted">
          Vista de calendario en construcción. Consume <code>clases</code> filtradas por
          la semana actual del alumno (ver <code>ClasesRepo</code>).
        </p>
      </Card>
    </div>
  );
}
