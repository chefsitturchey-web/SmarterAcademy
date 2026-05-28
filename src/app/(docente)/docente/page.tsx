import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Inicio Docente · SMARTER" };

export default async function DocenteHome() {
  const user = await requireCurrentUser();
  const repos = await getRepos();
  const [cursos, clasesSemana] = await Promise.all([
    repos.cursos.listByDocente(user.id),
    repos.clases.semanaForDocente(user.id),
  ]);

  return (
    <div className="max-w-7xl">
      <PageHeader
        title={`¡Hola, ${user.nombres}!`}
        subtitle={`Tienes ${cursos.length} cursos a tu cargo y ${clasesSemana.length} clases esta semana.`}
      />

      <Card>
        <h3 className="mb-4 font-display text-lg font-semibold">Mis cursos</h3>
        {cursos.length === 0 ? (
          <p className="text-sm text-muted">Aún no tienes cursos asignados.</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cursos.map((c) => (
              <li
                key={c.id}
                className="rounded-2xl border-[1.5px] border-border bg-canvas p-4"
              >
                <div className="font-display text-base font-semibold">{c.nombre}</div>
                {c.descripcion && <div className="text-xs text-muted">{c.descripcion}</div>}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
