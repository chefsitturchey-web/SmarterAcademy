import Link from "next/link";
import Image from "next/image";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";
import { CollapsablePanel } from "../_components/CollapsablePanel";
import { CrearTestimonioForm } from "./CrearTestimonioForm";
import {
  toggleTestimonioActivoAction,
  eliminarTestimonioAction,
} from "./actions";

export const metadata = { title: "Testimonios · CMS SMARTER" };

export default async function TestimoniosContenidoPage() {
  const repos = await getRepos();
  const testimonios = await repos.testimonios.listAll();
  const nextOrden =
    (testimonios.reduce((m, t) => Math.max(m, t.orden), 0) ?? 0) + 1;

  return (
    <div className="max-w-6xl">
      <div className="mb-3 text-sm">
        <Link href="/admin/contenido" className="text-pink hover:underline">
          ← Volver a contenido
        </Link>
      </div>
      <PageHeader
        title="Testimonios"
        subtitle={`${testimonios.filter((t) => t.activo).length} de ${testimonios.length} testimonios activos.`}
      />

      <div className="mb-5">
        <CollapsablePanel label="+ Crear testimonio" title="Nuevo testimonio">
          {(close) => <CrearTestimonioForm defaultOrden={nextOrden} onClose={close} />}
        </CollapsablePanel>
      </div>

      {testimonios.length === 0 ? (
        <Card>
          <p className="text-center text-muted">No hay testimonios todavía.</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {testimonios.map((t) => (
            <Card key={t.id} className={cn(!t.activo && "opacity-60")}>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-pink to-blue font-display text-lg font-bold text-white">
                  {t.avatar_url ? (
                    <Image src={t.avatar_url} alt={t.nombre} width={48} height={48} className="h-full w-full object-cover" />
                  ) : (
                    t.nombre[0]
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-muted">#{t.orden}</span>
                    <h3 className="font-display text-base font-semibold text-ink">{t.nombre}</h3>
                    {!t.activo && (
                      <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-600">
                        Inactivo
                      </span>
                    )}
                  </div>
                  {t.rol && <div className="text-xs text-muted">{t.rol}</div>}
                </div>
              </div>

              <div className="mt-3 flex gap-1 text-yellow">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="i-star" className="h-3.5 w-3.5" />
                ))}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink">&quot;{t.contenido}&quot;</p>

              <div className="mt-4 flex justify-end gap-2 border-t border-border pt-3">
                <form action={toggleTestimonioActivoAction}>
                  <input type="hidden" name="id" value={t.id} />
                  <input type="hidden" name="activo" value={String(t.activo)} />
                  <Button type="submit" variant="secondary" size="sm">
                    {t.activo ? "Desactivar" : "Reactivar"}
                  </Button>
                </form>
                <form action={eliminarTestimonioAction}>
                  <input type="hidden" name="id" value={t.id} />
                  <Button type="submit" variant="ghost" size="sm">
                    Eliminar
                  </Button>
                </form>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
