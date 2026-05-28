import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { RecomendacionForm } from "./_components/RecomendacionForm";

export const metadata = { title: "Recomendaciones semanales · Docente" };

/** Devuelve el lunes de la semana en curso en formato YYYY-MM-DD. */
function getMondayISO(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

export default async function RecomendacionesPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();

  const [alumnos, cursos] = await Promise.all([
    repos.usuarios.listAlumnosDelDocente(user.id),
    repos.cursos.listByDocente(user.id),
  ]);

  // Recomendaciones recientes que YO publiqué (cualquier alumno).
  const { data: recientes } = await repos.supabase
    .from("recomendaciones_semanales")
    .select(
      `id, semana_inicio, contenido, created_at,
       alumno:usuarios!recomendaciones_semanales_alumno_id_fkey(nombres, apellidos),
       curso:cursos(nombre)`
    )
    .eq("docente_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  return (
    <div className="grid max-w-6xl gap-6 lg:grid-cols-[1fr_1fr]">
      <div>
        <PageHeader
          title="Recomendaciones semanales"
          subtitle="Publica el cierre de semana de cada alumno."
        />
        <Card>
          <RecomendacionForm
            alumnos={alumnos.map((a) => ({ id: a.id, nombre: `${a.apellidos}, ${a.nombres}` }))}
            cursos={cursos.map((c) => ({ id: c.id, nombre: c.nombre }))}
            defaultSemana={getMondayISO()}
          />
        </Card>
      </div>

      <div>
        <PageHeader title="Publicadas recientes" subtitle="Tus últimas 10 recomendaciones." />
        <Card>
          {!recientes || recientes.length === 0 ? (
            <p className="rounded-xl bg-canvas p-4 text-center text-sm text-muted">
              Aún no has publicado recomendaciones. Esta semana puede ser la primera.
            </p>
          ) : (
            <ul className="space-y-3">
              {(recientes as unknown as Array<{
                id: string;
                semana_inicio: string;
                contenido: string;
                created_at: string;
                alumno: { nombres: string; apellidos: string };
                curso: { nombre: string } | null;
              }>).map((r) => (
                <li key={r.id} className="rounded-xl border-[1.5px] border-border bg-canvas p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-ink">
                        {r.alumno.nombres} {r.alumno.apellidos}
                      </div>
                      <div className="text-xs text-muted">
                        {r.curso?.nombre ?? "General"} · Semana del{" "}
                        {new Date(r.semana_inicio).toLocaleDateString("es-PE", { day: "2-digit", month: "short" })}
                      </div>
                    </div>
                  </div>
                  <p className="whitespace-pre-line text-sm text-ink">{r.contenido}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
