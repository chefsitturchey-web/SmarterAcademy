import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { AsistenciaRow } from "./_components/AsistenciaRow";
import type { AsistenciaEstado } from "@/types/database";

export const metadata = { title: "Pasar asistencia · Docente" };

interface SearchParams {
  clase?: string;
}

export default async function AsistenciaPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const user = await requireCurrentUser();
  const repos = await getRepos();

  // Clases de la semana del docente, para que elija una
  const clasesSemana = await repos.clases.semanaForDocente(user.id);
  const claseSeleccionada = params.clase
    ? clasesSemana.find((c) => c.id === params.clase) ?? null
    : null;

  // Si hay clase seleccionada → cargar alumnos inscritos en ese curso
  // + asistencias previas.
  let roster: {
    alumno_id: string;
    nombres: string;
    apellidos: string;
    estado: AsistenciaEstado | null;
  }[] = [];

  if (claseSeleccionada) {
    const { data: insc } = await repos.supabase
      .from("inscripciones")
      .select(`alumno:usuarios!inscripciones_alumno_id_fkey(id, nombres, apellidos)`)
      .eq("curso_id", claseSeleccionada.curso_id);

    const { data: yaRegistradas } = await repos.supabase
      .from("asistencias")
      .select("alumno_id, estado")
      .eq("clase_id", claseSeleccionada.id);

    const mapAsistencias = new Map<string, AsistenciaEstado>();
    (yaRegistradas ?? []).forEach((a) =>
      mapAsistencias.set(a.alumno_id as string, a.estado as AsistenciaEstado)
    );

    roster = ((insc ?? []) as unknown as { alumno: { id: string; nombres: string; apellidos: string } }[])
      .map(({ alumno }) => ({
        alumno_id: alumno.id,
        nombres: alumno.nombres,
        apellidos: alumno.apellidos,
        estado: mapAsistencias.get(alumno.id) ?? null,
      }))
      .sort((a, b) => a.apellidos.localeCompare(b.apellidos));
  }

  return (
    <div className="max-w-4xl">
      <PageHeader title="Pasar asistencia" subtitle="Selecciona la clase y registra a cada alumno." />

      <Card className="mb-6">
        <h3 className="mb-3 font-display text-base font-semibold">Clases de esta semana</h3>
        {clasesSemana.length === 0 ? (
          <p className="text-sm text-muted">No tienes clases programadas esta semana.</p>
        ) : (
          <ul className="flex flex-col gap-1.5">
            {clasesSemana.map((c) => {
              const isActive = c.id === claseSeleccionada?.id;
              const fecha = new Date(c.fecha_inicio);
              return (
                <li key={c.id}>
                  <Link
                    href={`/docente/asistencia?clase=${c.id}`}
                    className={
                      "flex items-center justify-between rounded-xl border-[1.5px] px-4 py-3 text-sm transition-colors " +
                      (isActive
                        ? "border-pink bg-pink-soft text-pink"
                        : "border-border bg-canvas text-ink hover:border-pink-soft")
                    }
                  >
                    <span className="font-semibold">{c.curso.nombre} · {c.titulo}</span>
                    <span className="text-xs">
                      {fecha.toLocaleString("es-PE", { weekday: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {claseSeleccionada && (
        <Card>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold">{claseSeleccionada.curso.nombre}</h3>
              <p className="text-xs text-muted">{claseSeleccionada.titulo}</p>
            </div>
            <span className="text-xs text-muted">{roster.length} alumno{roster.length === 1 ? "" : "s"}</span>
          </div>

          {roster.length === 0 ? (
            <p className="text-sm text-muted">No hay alumnos inscritos en este curso.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {roster.map((r) => (
                <li key={r.alumno_id}>
                  <AsistenciaRow
                    claseId={claseSeleccionada.id}
                    alumnoId={r.alumno_id}
                    alumnoNombre={`${r.apellidos}, ${r.nombres}`}
                    alumnoInicial={`${r.nombres[0] ?? ""}${r.apellidos[0] ?? ""}`.toUpperCase()}
                    estadoInicial={r.estado}
                  />
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
