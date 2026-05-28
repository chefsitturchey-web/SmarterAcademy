import Link from "next/link";
import type { CursoConProgreso } from "@/lib/repositories/cursos.repo";
import { Icon } from "@/components/ui/IconSprite";

export function CursosList({ cursos }: { cursos: CursoConProgreso[] }) {
  if (cursos.length === 0) {
    return (
      <p className="rounded-xl bg-canvas p-6 text-center text-sm text-muted">
        Aún no tienes cursos asignados. Tu coordinador te los asignará al iniciar el ciclo.
      </p>
    );
  }

  return (
    <ul>
      {cursos.map((c) => (
        <li
          key={c.id}
          className="grid grid-cols-[52px_1fr_auto] items-center gap-3.5 border-b border-border py-3.5 last:border-none"
        >
          <div
            className="flex h-13 w-13 items-center justify-center rounded-2xl"
            style={{ background: `${c.color}22`, color: c.color, width: 52, height: 52 }}
          >
            <Icon name="i-book" className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-ink">{c.nombre}</div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-1.5 max-w-[220px] flex-1 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink to-blue"
                  style={{ width: `${c.porcentaje}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-muted">{c.porcentaje}%</span>
            </div>
          </div>
          <Link
            href={`/cursos/${c.id}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink text-white transition-all hover:scale-110 hover:bg-blue"
            aria-label={`Abrir ${c.nombre}`}
          >
            <Icon name="i-arrow" className="h-4 w-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
