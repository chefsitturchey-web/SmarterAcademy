import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/IconSprite";
import {
  getMonday,
  parseWeekParam,
  toISODateLocal,
  addDays,
  formatWeekRange,
} from "@/lib/utils/week";
import { CalendarGrid } from "./_components/CalendarGrid";

export const metadata = { title: "Mi horario · Portal SMARTER" };

interface SearchParams {
  week?: string;
}

export default async function HorarioPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const user = await requireCurrentUser();
  const repos = await getRepos();

  // Calcular semana actual a renderizar
  const today = new Date();
  const target = parseWeekParam(params.week);
  const monday = getMonday(target);

  const prevWeek = toISODateLocal(addDays(monday, -7));
  const nextWeek = toISODateLocal(addDays(monday, 7));
  const todayMonday = toISODateLocal(getMonday(today));

  const clases = await repos.clases.weekForAlumno(user.id, monday);

  // Cursos únicos para la leyenda
  const cursosMap = new Map<string, { nombre: string; color: string }>();
  clases.forEach((c) => cursosMap.set(c.curso.id, { nombre: c.curso.nombre, color: c.curso.color }));
  const cursos = Array.from(cursosMap.values());

  // Resumen de la semana
  const totalMinutos = clases.reduce((acc, c) => acc + c.duracion_min, 0);
  const proximaClase = clases.find((c) => new Date(c.fecha_inicio) > today);

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Mi horario"
        subtitle={`${clases.length} clase${clases.length === 1 ? "" : "s"} esta semana · ${Math.round(totalMinutos / 60)}h totales`}
      />

      {/* Toolbar de navegación */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link
            href={`/horario?week=${prevWeek}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-border bg-white text-muted transition-colors hover:border-pink-soft hover:text-pink"
            aria-label="Semana anterior"
          >
            <Icon name="i-arrow" className="h-4 w-4 rotate-180" />
          </Link>
          <span className="px-2 font-display text-base font-semibold text-ink">
            {formatWeekRange(monday)}
          </span>
          <Link
            href={`/horario?week=${nextWeek}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-border bg-white text-muted transition-colors hover:border-pink-soft hover:text-pink"
            aria-label="Semana siguiente"
          >
            <Icon name="i-arrow" className="h-4 w-4" />
          </Link>
          <Link
            href={`/horario?week=${todayMonday}`}
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-pink px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-pink-light"
          >
            Hoy
          </Link>
        </div>

        {/* Leyenda de cursos */}
        {cursos.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {cursos.map((c) => (
              <span
                key={c.nombre}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-sm"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                {c.nombre}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Grilla */}
      {clases.length === 0 ? (
        <Card>
          <p className="py-8 text-center text-muted">
            No tienes clases programadas esta semana.
          </p>
        </Card>
      ) : (
        <CalendarGrid monday={monday} clases={clases} today={today} />
      )}

      {/* Resumen */}
      {clases.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">Clases</div>
            <div className="mt-1 font-display text-2xl font-bold text-pink">{clases.length}</div>
            <div className="text-xs text-muted">esta semana</div>
          </Card>
          <Card>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">Horas</div>
            <div className="mt-1 font-display text-2xl font-bold text-pink">
              {Math.round(totalMinutos / 60)}h
            </div>
            <div className="text-xs text-muted">de aprendizaje</div>
          </Card>
          <Card>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">Próxima clase</div>
            {proximaClase ? (
              <>
                <div className="mt-1 truncate font-display text-base font-bold text-ink">
                  {proximaClase.curso.nombre}
                </div>
                <div className="text-xs text-muted">
                  {new Date(proximaClase.fecha_inicio).toLocaleString("es-PE", {
                    weekday: "short",
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </>
            ) : (
              <div className="mt-1 text-sm text-muted">No hay clases pendientes esta semana</div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
