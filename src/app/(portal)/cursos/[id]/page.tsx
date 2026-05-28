import Link from "next/link";
import { notFound } from "next/navigation";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";
import type { Clase, Material, MaterialTipo } from "@/types/database";
import { AutoevalDialog } from "./_components/AutoevalDialog";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const repos = await getRepos();
  const c = await repos.cursos.getById(id);
  return { title: c ? `${c.nombre} · Portal SMARTER` : "Curso no encontrado" };
}

type ClaseEstadoUI = "terminada" | "en_vivo" | "proxima" | "futura" | "cancelada";

function uiEstado(c: Clase, now = new Date()): ClaseEstadoUI {
  if (c.estado === "cancelada") return "cancelada";
  if (c.estado === "terminada") return "terminada";
  const start = new Date(c.fecha_inicio);
  const end = new Date(start.getTime() + c.duracion_min * 60_000);
  if (start.getTime() <= now.getTime() && now.getTime() <= end.getTime()) return "en_vivo";
  // próxima = la primera futura programada
  if (start.getTime() > now.getTime()) return "futura";
  return "terminada";
}

const ESTADO_PILL: Record<ClaseEstadoUI, { label: string; className: string }> = {
  terminada: { label: "Terminada", className: "bg-green-soft text-green" },
  en_vivo: { label: "EN VIVO", className: "bg-pink text-white pulse-halo" },
  proxima: { label: "Próxima", className: "bg-blue-soft text-blue" },
  futura: { label: "Programada", className: "bg-canvas text-muted" },
  cancelada: { label: "Cancelada", className: "bg-red-100 text-red-600" },
};

const TIPO_ICON: Record<MaterialTipo, "i-doc" | "i-video" | "i-folder"> = {
  pdf: "i-doc",
  video: "i-video",
  link: "i-folder",
  imagen: "i-folder",
};

export default async function CursoDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireCurrentUser();
  const repos = await getRepos();

  const curso = await repos.cursos.getById(id);
  if (!curso) notFound();

  const [clases, materiales, promedio] = await Promise.all([
    repos.clases.listByCurso(id),
    repos.materiales.listByCurso(id),
    repos.autoevaluaciones.promedioByCurso(user.id, id),
  ]);

  const autoevalMap = await repos.autoevaluaciones.byAlumnoMap(
    user.id,
    clases.map((c) => c.id)
  );

  // Marcar la primera clase futura como "proxima" en UI
  const now = new Date();
  let firstFutureIdx = -1;
  const clasesUI = clases.map((c, i) => {
    const estado = uiEstado(c, now);
    if (estado === "futura" && firstFutureIdx === -1) firstFutureIdx = i;
    return { clase: c, estado };
  });
  if (firstFutureIdx !== -1) {
    clasesUI[firstFutureIdx].estado = "proxima";
  }

  const terminadas = clasesUI.filter((c) => c.estado === "terminada").length;
  const total = clasesUI.length;
  const avance = total === 0 ? 0 : Math.round((terminadas / total) * 100);

  // Cargar nombre del docente (puede ser null)
  let docenteNombre: string | null = null;
  if (curso.docente_id) {
    const d = await repos.usuarios.getById(curso.docente_id);
    if (d) docenteNombre = `${d.nombres} ${d.apellidos}`;
  }

  return (
    <div className="max-w-7xl">
      <div className="mb-6">
        <Link href="/cursos" className="text-sm text-pink hover:underline">
          ← Volver a mis cursos
        </Link>
      </div>

      {/* Hero */}
      <div
        className="mb-6 overflow-hidden rounded-3xl p-8 text-white"
        style={{ background: `linear-gradient(135deg, ${curso.color}, ${curso.color}cc 60%, var(--blue))` }}
      >
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider opacity-90">Curso</p>
            <h1 className="mt-1 font-display text-4xl font-bold leading-tight">{curso.nombre}</h1>
            {curso.descripcion && <p className="mt-2 max-w-xl text-sm opacity-90">{curso.descripcion}</p>}
            {docenteNombre && <p className="mt-3 text-sm opacity-90">Prof. {docenteNombre}</p>}
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-md">
              <div className="font-display text-2xl font-bold">{avance}%</div>
              <div className="text-[11px] uppercase opacity-85">Avance</div>
            </div>
            <div className="rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-md">
              <div className="font-display text-2xl font-bold">{terminadas}/{total}</div>
              <div className="text-[11px] uppercase opacity-85">Clases</div>
            </div>
            <div className="rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-md">
              <div className="font-display text-2xl font-bold">
                {promedio.total > 0 ? `${promedio.promedio}%` : "—"}
              </div>
              <div className="text-[11px] uppercase opacity-85">Autoeval.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Plan de clases */}
        <Card>
          <PageHeader title="Plan de clases" />
          {clasesUI.length === 0 ? (
            <p className="rounded-xl bg-canvas p-6 text-center text-sm text-muted">
              Aún no hay clases programadas para este curso.
            </p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {clasesUI.map(({ clase, estado }, i) => {
                const pill = ESTADO_PILL[estado];
                const fecha = new Date(clase.fecha_inicio);
                const autoeval = autoevalMap.get(clase.id) ?? null;
                const canCalificar = estado === "terminada" || estado === "en_vivo";
                return (
                  <li
                    key={clase.id}
                    className="flex flex-wrap items-center gap-3 rounded-2xl border-[1.5px] border-border bg-canvas p-3"
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full font-display text-sm font-bold",
                        estado === "terminada" && "bg-green text-white",
                        estado === "en_vivo" && "bg-pink text-white pulse-halo",
                        (estado === "proxima" || estado === "futura") && "bg-pink-soft text-pink",
                        estado === "cancelada" && "bg-red-100 text-red-600"
                      )}
                    >
                      {estado === "terminada" ? "✓" : i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-ink">{clase.titulo}</div>
                      <div className="text-xs text-muted">
                        {fecha.toLocaleString("es-PE", {
                          weekday: "short",
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {" · "}
                        {clase.duracion_min} min
                      </div>
                    </div>

                    <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider", pill.className)}>
                      {pill.label}
                    </span>

                    {estado === "en_vivo" && clase.link_meet && (
                      <a
                        href={clase.link_meet}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-pink px-3 py-1.5 text-xs font-bold text-white"
                      >
                        Entrar
                      </a>
                    )}
                    {canCalificar && (
                      <AutoevalDialog
                        claseId={clase.id}
                        claseTitulo={clase.titulo}
                        porcentajeActual={autoeval?.porcentaje ?? null}
                        comentarioActual={autoeval?.comentario ?? null}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        {/* Materiales del curso */}
        <Card>
          <PageHeader title="Materiales" />
          {materiales.length === 0 ? (
            <p className="rounded-xl bg-canvas p-6 text-center text-sm text-muted">
              El docente aún no ha subido materiales para este curso.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {materiales.map((m: Material) => (
                <li key={m.id}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border-[1.5px] border-transparent bg-canvas p-3 transition-all hover:border-pink-soft hover:bg-pink-bg"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-soft text-pink">
                      <Icon name={TIPO_ICON[m.tipo]} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-ink">{m.titulo}</div>
                      <div className="text-xs text-muted">
                        {m.tipo.toUpperCase()}
                        {m.size_kb ? ` · ${Math.round(m.size_kb / 1024)} MB` : ""}
                      </div>
                    </div>
                    <Icon name="i-download" className="h-4 w-4 text-muted-light" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
