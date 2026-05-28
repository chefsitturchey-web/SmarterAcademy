import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { MONEDA_LABEL } from "@/lib/constants/monedas";
import { AsignarForm } from "./_components/AsignarForm";

export const metadata = { title: "Asignar Monedas SMARTER · Docente" };

export default async function MonedasPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();

  const alumnos = await repos.usuarios.listAlumnosDelDocente(user.id);

  // Historial de monedas entregadas por este docente
  const { data: historial } = await repos.supabase
    .from("monedas_movimientos")
    .select(
      `id, tipo_moneda, cantidad, motivo, created_at,
       alumno:usuarios!monedas_movimientos_alumno_id_fkey(nombres, apellidos)`
    )
    .eq("asignado_por", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <div className="grid max-w-6xl gap-6 lg:grid-cols-[1fr_1fr]">
      <div>
        <PageHeader title="Asignar Monedas SMARTER" subtitle="Premia el progreso y la participación de tus alumnos." />
        <Card>
          <AsignarForm
            alumnos={alumnos.map((a) => ({
              id: a.id,
              nombre: `${a.apellidos}, ${a.nombres}`,
            }))}
          />
        </Card>
      </div>

      <div>
        <PageHeader title="Mis entregas recientes" subtitle="Últimas monedas que asignaste." />
        <Card>
          {!historial || historial.length === 0 ? (
            <p className="rounded-xl bg-canvas p-4 text-center text-sm text-muted">
              Aún no has entregado monedas. Empieza con un Círculo por una buena participación.
            </p>
          ) : (
            <ul className="space-y-2">
              {(historial as unknown as Array<{
                id: string;
                tipo_moneda: keyof typeof MONEDA_LABEL;
                cantidad: number;
                motivo: string;
                created_at: string;
                alumno: { nombres: string; apellidos: string };
              }>).map((m) => (
                <li key={m.id} className="rounded-xl bg-canvas px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-ink">
                      {m.alumno.nombres} {m.alumno.apellidos}
                    </div>
                    <span className="rounded-full bg-pink-soft px-2.5 py-0.5 text-xs font-bold text-pink">
                      +{m.cantidad} {MONEDA_LABEL[m.tipo_moneda]}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-muted">{m.motivo}</div>
                  <div className="mt-1 text-[11px] text-muted-light">
                    {new Date(m.created_at).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" })}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
