import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Icon } from "@/components/ui/IconSprite";
import { ProximaClaseCard } from "./_components/ProximaClaseCard";
import { CursosList } from "./_components/CursosList";
import { StatCards } from "./_components/StatCards";

export const metadata = { title: "Inicio · Portal SMARTER" };

export default async function PortalHomePage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();

  // Cargar datos en paralelo
  const [cursos, proximas, balance] = await Promise.all([
    repos.cursos.listMine(user.id),
    repos.clases.upcomingForAlumno(user.id, 4),
    repos.monedas.balanceFor(user.id),
  ]);

  const totalMonedas = balance.circulo + balance.triangulo + balance.cuadrado + balance.jefe;
  const proximaPrincipal = proximas[0] ?? null;
  const proximasSemana = proximas.slice(1, 4);

  return (
    <div className="max-w-7xl">
      {/* Topbar / Greeting */}
      <div className="mb-7 flex items-center justify-between gap-5">
        <div>
          <h1 className="font-display text-3xl font-bold leading-tight text-ink">
            ¡Hola, {user.nombres}! <span className="wave">👋</span>
          </h1>
          <p className="mt-1 text-sm text-muted">Esto es lo que tienes hoy en SMARTER.</p>
        </div>
      </div>

      {/* Stats */}
      <StatCards
        cursosActivos={cursos.length}
        clasesSemana={proximas.length}
        promedio={null /* TODO: calcular promedio de autoeval */}
        monedas={totalMonedas}
      />

      {/* Grid principal */}
      <div className="mt-7 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Mis cursos</CardTitle>
            <a href="/cursos" className="inline-flex items-center gap-1 text-sm font-semibold text-pink">
              Ver todos <Icon name="i-arrow" className="h-3.5 w-3.5" />
            </a>
          </CardHeader>
          <CursosList cursos={cursos} />
        </Card>

        <div className="space-y-5">
          {proximaPrincipal && <ProximaClaseCard clase={proximaPrincipal} />}
          {proximasSemana.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Esta semana</CardTitle>
                <a href="/horario" className="inline-flex items-center gap-1 text-sm font-semibold text-pink">
                  Calendario <Icon name="i-arrow" className="h-3.5 w-3.5" />
                </a>
              </CardHeader>
              <ul className="space-y-3">
                {proximasSemana.map((c) => {
                  const d = new Date(c.fecha_inicio);
                  return (
                    <li key={c.id} className="flex items-center gap-3 border-b border-border pb-3 last:border-none last:pb-0">
                      <div className="rounded-xl bg-pink-soft px-3 py-1.5 text-center text-pink">
                        <div className="font-display text-base font-bold leading-none">
                          {String(d.getDate()).padStart(2, "0")}
                        </div>
                        <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider">
                          {d.toLocaleString("es-PE", { month: "short" })}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-ink">{c.curso.nombre} · {c.titulo}</div>
                        <div className="text-xs text-muted">
                          {d.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
