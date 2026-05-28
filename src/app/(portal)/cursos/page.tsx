import Link from "next/link";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/IconSprite";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Mis cursos · Portal SMARTER" };

export default async function CursosPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();
  const cursos = await repos.cursos.listMine(user.id);

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Mis cursos"
        subtitle={`Tienes ${cursos.length} cursos activos este ciclo.`}
      />

      {cursos.length === 0 ? (
        <Card>
          <p className="text-center text-muted">
            Aún no tienes cursos asignados. Comunícate con tu coordinador.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cursos.map((c) => (
            <Link
              key={c.id}
              href={`/cursos/${c.id}`}
              className="group overflow-hidden rounded-3xl border-[1.5px] border-border bg-white transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className="flex h-32 items-center justify-center text-white"
                style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}cc)` }}
              >
                <Icon name="i-book" className="h-14 w-14" />
              </div>
              <div className="p-5">
                <div className="font-display text-lg font-semibold text-ink">{c.nombre}</div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-green" />
                  {c.descripcion ?? "—"}
                </div>
                <div className="mt-4">
                  <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-pink to-blue"
                      style={{ width: `${c.porcentaje}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between text-xs">
                    <span className="text-muted">Avance</span>
                    <strong className="font-display text-pink">{c.porcentaje}%</strong>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
