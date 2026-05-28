import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Recomendaciones · Portal SMARTER" };

/**
 * Recomendaciones semanales redactadas por los docentes.
 * Disponible para todos los alumnos (virtual y presencial).
 */
export default async function RecomendacionesPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();
  const lista = await repos.recomendaciones.listForAlumno(user.id);

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Recomendaciones semanales"
        subtitle="Comentarios de tus docentes sobre tu progreso."
      />

      {lista.length === 0 ? (
        <Card>
          <p className="text-center text-muted">
            Aún no tienes recomendaciones. Tus docentes te las dejarán al cierre de cada semana.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {lista.map((r) => (
            <Card key={r.id}>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="font-display text-base font-semibold text-ink">
                    {r.docente.nombres} {r.docente.apellidos}
                  </div>
                  {r.curso && <div className="text-xs text-muted">{r.curso.nombre}</div>}
                </div>
                <span className="rounded-full bg-pink-soft px-3 py-1 text-xs font-bold text-pink">
                  Semana del {new Date(r.semana_inicio).toLocaleDateString("es-PE", { day: "2-digit", month: "short" })}
                </span>
              </div>
              <p className="whitespace-pre-line leading-relaxed text-ink">{r.contenido}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
