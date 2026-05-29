import Link from "next/link";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";
import { CollapsablePanel } from "../_components/CollapsablePanel";
import { CrearMaterialForm } from "./CrearMaterialForm";
import {
  toggleMaterialActivoAction,
  eliminarMaterialAction,
} from "./actions";

export const metadata = { title: "Materiales gratis · CMS SMARTER" };

export default async function MaterialesContenidoPage() {
  const repos = await getRepos();
  const materiales = await repos.materialesPublicos.listAll();
  const nextOrden =
    (materiales.reduce((m, x) => Math.max(m, x.orden), 0) ?? 0) + 1;

  return (
    <div className="max-w-6xl">
      <div className="mb-3 text-sm">
        <Link href="/admin/contenido" className="text-pink hover:underline">
          ← Volver a contenido
        </Link>
      </div>
      <PageHeader
        title="Materiales gratis"
        subtitle={`${materiales.filter((m) => m.activo).length} de ${materiales.length} materiales activos.`}
      />

      <div className="mb-5">
        <CollapsablePanel label="+ Publicar material" title="Nuevo material gratis">
          {(close) => <CrearMaterialForm defaultOrden={nextOrden} onClose={close} />}
        </CollapsablePanel>
      </div>

      {materiales.length === 0 ? (
        <Card>
          <p className="text-center text-muted">
            No hay materiales publicados todavía.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {materiales.map((m) => (
            <Card key={m.id} className={cn(!m.activo && "opacity-60")}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 flex-1 gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-pink-soft text-pink">
                    <Icon name="i-doc" className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-muted">#{m.orden}</span>
                      <h3 className="font-display text-base font-semibold text-ink">{m.titulo}</h3>
                      {!m.activo && (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-600">
                          Inactivo
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-muted">
                      {[m.grado, m.paginas ? `${m.paginas} páginas` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                    {m.descripcion && (
                      <p className="mt-1 text-sm text-muted">{m.descripcion}</p>
                    )}
                    <a
                      href={m.url_archivo}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 truncate text-xs text-pink hover:underline"
                    >
                      <Icon name="i-download" className="h-3 w-3" />
                      {m.url_archivo}
                    </a>
                  </div>
                </div>

                <div className="flex flex-shrink-0 gap-2">
                  <form action={toggleMaterialActivoAction}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="activo" value={String(m.activo)} />
                    <Button type="submit" variant="secondary" size="sm">
                      {m.activo ? "Desactivar" : "Reactivar"}
                    </Button>
                  </form>
                  <form action={eliminarMaterialAction}>
                    <input type="hidden" name="id" value={m.id} />
                    <Button type="submit" variant="ghost" size="sm">
                      Eliminar
                    </Button>
                  </form>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
