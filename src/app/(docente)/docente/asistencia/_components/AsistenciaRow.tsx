"use client";

import { useState, useTransition } from "react";
import { cn } from "@/lib/utils/cn";
import { registrarAsistenciaAction } from "../actions";
import type { AsistenciaEstado } from "@/types/database";

interface Props {
  claseId: string;
  alumnoId: string;
  alumnoNombre: string;
  alumnoInicial: string;
  estadoInicial: AsistenciaEstado | null;
}

const ESTADOS: { value: AsistenciaEstado; label: string; activeClass: string; idleClass: string }[] = [
  { value: "presente", label: "Presente", activeClass: "bg-green text-white border-green", idleClass: "border-border text-muted hover:border-green hover:text-green" },
  { value: "tarde", label: "Tarde", activeClass: "bg-yellow text-ink border-yellow", idleClass: "border-border text-muted hover:border-yellow hover:text-orange-600" },
  { value: "falta", label: "Falta", activeClass: "bg-red-500 text-white border-red-500", idleClass: "border-border text-muted hover:border-red-400 hover:text-red-600" },
  { value: "justificada", label: "Justif.", activeClass: "bg-blue text-white border-blue", idleClass: "border-border text-muted hover:border-blue hover:text-blue" },
];

export function AsistenciaRow({ claseId, alumnoId, alumnoNombre, alumnoInicial, estadoInicial }: Props) {
  const [estado, setEstado] = useState<AsistenciaEstado | null>(estadoInicial);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSelect(nuevo: AsistenciaEstado) {
    if (estado === nuevo || pending) return;
    setError(null);
    setEstado(nuevo);
    startTransition(async () => {
      const fd = new FormData();
      fd.set("clase_id", claseId);
      fd.set("alumno_id", alumnoId);
      fd.set("estado", nuevo);
      const r = await registrarAsistenciaAction({}, fd);
      if (r.error) {
        setError(r.error);
        setEstado(estadoInicial);
      }
    });
  }

  return (
    <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-border bg-white p-3 transition-colors hover:border-pink-soft">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-blue text-sm font-bold text-white">
        {alumnoInicial}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-ink">{alumnoNombre}</div>
        {error && <div className="text-xs text-red-500">{error}</div>}
        {pending && <div className="text-xs text-muted">Guardando…</div>}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {ESTADOS.map((e) => {
          const active = estado === e.value;
          return (
            <button
              key={e.value}
              type="button"
              onClick={() => handleSelect(e.value)}
              disabled={pending}
              className={cn(
                "rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-colors disabled:opacity-60",
                active ? e.activeClass : e.idleClass
              )}
            >
              {e.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
