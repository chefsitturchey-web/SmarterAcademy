import Image from "next/image";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { MONEDA_AVATAR, MONEDA_LABEL, balanceEnCirculos } from "@/lib/constants/monedas";
import type { MonedaTipo } from "@/types/database";
import { TiendaCliente } from "./_components/TiendaCliente";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

export const metadata = { title: "Banco SMARTER" };

const TIPOS: MonedaTipo[] = ["circulo", "triangulo", "cuadrado", "jefe"];

export default async function BancoPage() {
  const user = await requireCurrentUser();
  const repos = await getRepos();

  const [balance, historial, items, categorias] = await Promise.all([
    repos.monedas.balanceFor(user.id),
    repos.monedas.historial(user.id, 20),
    repos.canjes.listItems(),
    repos.canjes.listCategorias(),
  ]);

  const total = TIPOS.reduce((acc, t) => acc + balance[t], 0);
  const balanceCirculos = balanceEnCirculos(balance);
  const isAlumnoVirtual = user.role === "alumno_virtual";

  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Banco SMARTER"
        subtitle="Tu progreso tiene recompensa. Canjea tus monedas por premios."
      />

      {/* Hero billetera */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-pink via-purple to-blue p-8 text-white shadow-md">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(255,255,255,0.25), transparent 55%), radial-gradient(circle at 15% 90%, rgba(255,255,255,0.18), transparent 55%)",
          }}
        />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-90">
              Mi billetera SMARTER
            </div>
            <div className="mt-2 font-display text-6xl font-bold leading-none">
              {total} <span className="text-2xl font-medium opacity-90">monedas</span>
            </div>
            <div className="mt-2 text-sm opacity-90">
              Equivalente a <strong>{balanceCirculos} círculos</strong>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {TIPOS.map((t) => (
              <div
                key={t}
                className="rounded-2xl border border-white/30 bg-white/15 p-3 text-center backdrop-blur-md transition-transform hover:scale-105"
              >
                <Image
                  src={MONEDA_AVATAR[t]}
                  alt={MONEDA_LABEL[t]}
                  width={50}
                  height={50}
                  className="mx-auto h-12 w-12 object-contain"
                />
                <div className="mt-1.5 text-xs font-semibold">{MONEDA_LABEL[t]}</div>
                <div className="font-display text-base font-bold">×{balance[t]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tienda */}
      {isAlumnoVirtual ? (
        <section className="mb-10">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-bold text-ink">Tienda SMARTER</h2>
            <p className="mt-1 text-sm text-muted">
              Canjea tus monedas por skins, stickers y premios reales.
            </p>
          </div>
          {items.length === 0 ? (
            <Card>
              <EmptyState
                icon="i-trophy"
                title="La tienda está vacía"
                description="Tu coordinador aún no ha publicado items. Vuelve más tarde."
              />
            </Card>
          ) : (
            <TiendaCliente
              items={items}
              categorias={categorias}
              balanceCirculos={balanceCirculos}
            />
          )}
        </section>
      ) : null}

      {/* Historial */}
      <Card>
        <h3 className="mb-4 font-display text-lg font-semibold">Mi historial</h3>
        {historial.length === 0 ? (
          <EmptyState
            icon="i-clock"
            title="Aún no tienes movimientos"
            description="Pídele a tu docente que te premie con monedas SMARTER por tu participación."
          />
        ) : (
          <ul className="space-y-2">
            {historial.map((mov) => (
              <li
                key={mov.id}
                className="flex items-center justify-between rounded-xl bg-canvas px-4 py-3 transition-colors hover:bg-pink-bg"
              >
                <div>
                  <div className="text-sm font-semibold text-ink">{mov.motivo}</div>
                  <div className="text-xs text-muted">
                    {formatDistanceToNow(new Date(mov.created_at), { addSuffix: true, locale: es })}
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
