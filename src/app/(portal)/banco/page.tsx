import Image from "next/image";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { MONEDA_AVATAR, MONEDA_LABEL } from "@/lib/constants/monedas";
import type { MonedaTipo } from "@/types/database";

export const metadata = { title: "Banco SMARTER · Portal SMARTER" };

const TIPOS: MonedaTipo[] = ["circulo", "triangulo", "cuadrado", "jefe"];

export default async function BancoPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();
  const [balance, historial] = await Promise.all([
    repos.monedas.balanceFor(user.id),
    repos.monedas.historial(user.id, 15),
  ]);

  const total = TIPOS.reduce((acc, t) => acc + balance[t], 0);

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Banco SMARTER"
        subtitle="Tu progreso tiene recompensa. Canjea tus monedas por premios."
      />

      {/* Hero */}
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-pink via-purple to-blue p-8 text-white">
        <div className="relative grid items-center gap-7 md:grid-cols-[1fr_auto]">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-90">
              Mi billetera SMARTER
            </div>
            <div className="mt-2 font-display text-6xl font-bold leading-none">
              {total} <span className="text-2xl font-medium opacity-90">monedas</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {TIPOS.map((t) => (
              <div key={t} className="rounded-2xl border border-white/30 bg-white/15 p-3 text-center backdrop-blur-md">
                <Image src={MONEDA_AVATAR[t]} alt={MONEDA_LABEL[t]} width={50} height={50} className="mx-auto h-12 w-12 object-contain" />
                <div className="mt-1.5 text-xs font-semibold">{MONEDA_LABEL[t]}</div>
                <div className="font-display text-base font-bold">×{balance[t]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Historial */}
      <Card>
        <h3 className="mb-4 font-display text-lg font-semibold">Mi historial</h3>
        {historial.length === 0 ? (
          <p className="rounded-xl bg-canvas p-6 text-center text-sm text-muted">
            Aún no tienes movimientos. Pídele a tu docente que te premie con monedas SMARTER.
          </p>
        ) : (
          <ul className="space-y-2">
            {historial.map((mov) => (
              <li key={mov.id} className="flex items-center justify-between rounded-xl bg-canvas px-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-ink">{mov.motivo}</div>
                  <div className="text-xs text-muted">
                    {new Date(mov.created_at).toLocaleString("es-PE", { dateStyle: "medium" })}
                  </div>
                </div>
                <div
                  className={
                    "font-display text-base font-bold " +
                    (mov.cantidad > 0 ? "text-green" : "text-pink")
                  }
                >
                  {mov.cantidad > 0 ? "+" : ""}
                  {mov.cantidad} {MONEDA_LABEL[mov.tipo_moneda]}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
