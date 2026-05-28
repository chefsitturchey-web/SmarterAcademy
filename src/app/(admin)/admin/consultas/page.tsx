import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { marcarAtendidaAction } from "./actions";

export const metadata = { title: "Consultas · CMS SMARTER" };

const MODALIDAD_LABEL = {
  virtual: { label: "Virtual", className: "bg-pink-soft text-pink" },
  presencial: { label: "Presencial", className: "bg-blue-soft text-blue" },
  ambas: { label: "Ambas", className: "bg-purple-soft text-purple" },
} as const;

export default async function ConsultasPage({
  searchParams,
}: {
  searchParams: Promise<{ filtro?: string }>;
}) {
  const params = await searchParams;
  const filtro = params.filtro === "atendidas" ? true : params.filtro === "pendientes" ? false : undefined;

  const repos = await getRepos();
  const consultas = await repos.consultas.list(filtro);
  const pendientesCount = (await repos.consultas.list(false)).length;

  return (
    <div className="max-w-6xl">
      <PageHeader
        title="Consultas de inscripción"
        subtitle="Bandeja de consultas recibidas desde la página pública."
      />

      <nav className="mb-5 inline-flex gap-1 rounded-xl bg-canvas p-1">
        <FilterTab href="/admin/consultas" label="Todas" active={filtro === undefined} />
        <FilterTab
          href="/admin/consultas?filtro=pendientes"
          label={`Pendientes (${pendientesCount})`}
          active={filtro === false}
        />
        <FilterTab href="/admin/consultas?filtro=atendidas" label="Atendidas" active={filtro === true} />
      </nav>

      {consultas.length === 0 ? (
        <Card>
          <p className="text-center text-muted">No hay consultas en esta vista.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {consultas.map((c) => {
            const mod = MODALIDAD_LABEL[c.modalidad];
            const waLink = `https://wa.me/51${c.whatsapp.replace(/\D/g, "")}`;
            return (
              <Card key={c.id} className={cn("relative", c.atendido && "opacity-70")}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {c.alumno_nombre}
                      </h3>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-bold", mod.className)}>
                        {mod.label}
                      </span>
                      {c.atendido ? (
                        <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-[11px] font-bold text-green">
                          Atendida
                        </span>
                      ) : (
                        <span className="rounded-full bg-yellow/30 px-2.5 py-0.5 text-[11px] font-bold text-orange-600">
                          Pendiente
                        </span>
                      )}
                    </div>

                    <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                      <Field label="Grado" value={c.grado ?? "—"} />
                      <Field label="Programa" value={c.programa_interes ?? "—"} />
                      <Field label="Apoderado" value={c.apoderado_nombre ?? "—"} />
                      <Field label="WhatsApp" value={c.whatsapp} />
                      {c.email && <Field label="Email" value={c.email} />}
                    </dl>

                    {c.comentario && (
                      <p className="mt-3 rounded-xl bg-canvas p-3 text-sm text-ink">{c.comentario}</p>
                    )}

                    <p className="mt-3 text-xs text-muted">
                      Recibida {new Date(c.created_at).toLocaleString("es-PE", { dateStyle: "long", timeStyle: "short" })}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-green px-4 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      Contactar por WhatsApp
                    </a>
                    {!c.atendido && (
                      <form action={marcarAtendidaAction}>
                        <input type="hidden" name="id" value={c.id} />
                        <Button type="submit" variant="secondary" size="sm" className="w-full">
                          Marcar como atendida
                        </Button>
                      </form>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterTab({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <a
      href={href}
      className={cn(
        "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
        active ? "bg-white text-pink shadow-sm" : "text-muted hover:text-ink"
      )}
    >
      {label}
    </a>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</dt>
      <dd className="text-sm text-ink">{value}</dd>
    </div>
  );
}
