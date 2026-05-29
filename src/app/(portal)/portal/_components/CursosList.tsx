"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CursoConProgreso } from "@/lib/repositories/cursos.repo";
import { Icon } from "@/components/ui/IconSprite";
import { EmptyState } from "@/components/ui/EmptyState";

export function CursosList({ cursos }: { cursos: CursoConProgreso[] }) {
  if (cursos.length === 0) {
    return (
      <EmptyState
        icon="i-book"
        title="Aún no tienes cursos asignados"
        description="Tu coordinador te los asignará al iniciar el ciclo."
      />
    );
  }

  return (
    <ul>
      {cursos.map((c, i) => (
        <motion.li
          key={c.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          className="grid grid-cols-[52px_1fr_auto] items-center gap-3.5 border-b border-border py-3.5 last:border-none"
        >
          <div
            className="flex items-center justify-center rounded-2xl"
            style={{
              background: `${c.color}22`,
              color: c.color,
              width: 52,
              height: 52,
            }}
          >
            <Icon name="i-book" className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-ink">{c.nombre}</div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-1.5 max-w-[220px] flex-1 overflow-hidden rounded-full bg-border">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-pink to-blue"
                  initial={{ width: 0 }}
                  animate={{ width: `${c.porcentaje}%` }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.7, ease: "easeOut" }}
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
        </motion.li>
      ))}
    </ul>
  );
}
