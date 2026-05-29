import Link from "next/link";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { CollapsablePanel } from "../_components/CollapsablePanel";
import { CrearProgramaForm } from "./CrearProgramaForm";
import { toggleProgramaActivoAction, eliminarProgramaAction } from "./actions";

export const metadata = { title: "Programas · CMS SMARTER" };

const MODALIDAD_PILL = {
  virtual: "bg-pink-soft text-pink",
  presencial: "bg-blue-soft text-blue",
  ambas: "bg-purple-soft text-purple",
};

export default async function ProgramasContenidoPage() {
  const repos = await getRepos();
  const programas = await repos.programas.listAll();
  const nextOrden = (programas.reduce((m, p) => Math.max(m, p.orden), 0) ?? 0) + 1;

  return (
    <div className="max-w-6xl">
      <div className="mb-3 text-sm">
        <Link href="/admin/contenido" className="text-pink hover:underline">
          ← Volver a contenido
        </Link>
      </div>
      <PageHeader
        title="Programas"
        subtitle={`${programas.filter((p) => p.activo).length} de ${programas.length} programas activos en el landing.`}
      />

      <div className="mb-5">
        <CollapsablePanel label="+ Crear programa" title="Nuevo programa">
          {(close) => <CrearProgramaForm defaultOrden={nextOrden} onClose={close} />}
        </CollapsablePanel>
      </div>

      {programas.length === 0 ? (
        <Card>
          <p className="text-center text-muted">No hay programas creados todavía.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {programas.map((p) => (
            <Card key={p.id} className={cn(!p.activo && "opacity-60")}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-muted">#{p.orden}</span>
                    <h3 className="font-display text-lg font-semibold text-ink">{p.nombre}</h3>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                        MODALIDAD_PILL[p.modalidad]
                      )}
                    >
                      {p.modalidad}
                    </span>
                    {!p.activo && (
                      <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-600">
                        Inactivo
                      </span>
                    )}
                  </div>
                  {p.target_grado && (
                    <p className="mt-1 text-xs uppercase tracking-wide text-pink">
                      {p.target_grado}
                    </p>
                  )}
                  {p.descripcion && (
                    <p className="mt-2 text-sm text-muted">{p.descripcion}</p>
                  )}
                </div>

                <div className="flex flex-shrink-0 gap-2">
                  <form action={toggleProgramaActivoAction}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="activo" value={String(p.activo)} />
                    <Button type="submit" variant="secondary" size="sm">
                      {p.activo ? "Desactivar" : "Reactivar"}
                    </Button>
                  </form>
                  <form action={eliminarProgramaAction}>
                    <input type="hidden" name="id" value={p.id} />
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
