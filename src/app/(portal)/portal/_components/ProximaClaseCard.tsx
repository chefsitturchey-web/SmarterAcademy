"use client";

import { useEffect, useState } from "react";
import type { ClaseConCurso } from "@/lib/repositories/clases.repo";
import { Icon } from "@/components/ui/IconSprite";

function calcCountdown(target: Date) {
  const ms = target.getTime() - Date.now();
  if (ms <= 0) return { h: 0, m: 0, s: 0, joinable: true };
  const total = Math.floor(ms / 1000);
  return {
    h: Math.floor(total / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
    joinable: ms < 15 * 60_000, // dejar entrar 15min antes
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function ProximaClaseCard({ clase }: { clase: ClaseConCurso }) {
  const target = new Date(clase.fecha_inicio);
  const [t, setT] = useState(() => calcCountdown(target));

  useEffect(() => {
    const id = setInterval(() => setT(calcCountdown(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink to-blue p-6 text-white shadow-md">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2), transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15), transparent 50%)",
        }}
      />
      <div className="relative">
        <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-90">
          <Icon name="i-clock" className="h-3 w-3" />
          Próxima clase
        </div>
        <h3 className="font-display text-2xl font-semibold leading-tight">
          {clase.curso.nombre} · {clase.titulo}
        </h3>
        <div className="mt-1 text-sm opacity-90">
          {target.toLocaleString("es-PE", {
            weekday: "long",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>

        <div className="my-5 grid grid-cols-3 gap-2">
          {[
            { num: t.h, lbl: "Horas" },
            { num: t.m, lbl: "Min" },
            { num: t.s, lbl: "Seg" },
          ].map((b) => (
            <div key={b.lbl} className="rounded-xl bg-white/20 px-1.5 py-2.5 text-center backdrop-blur-md">
              <div className="font-display text-2xl font-bold leading-none">{pad(b.num)}</div>
              <div className="mt-1 text-[10px] uppercase tracking-wider opacity-85">{b.lbl}</div>
            </div>
          ))}
        </div>

        {clase.link_meet ? (
          <a
            href={clase.link_meet}
            target="_blank"
            rel="noreferrer"
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-transform ${
              t.joinable ? "bg-white text-pink hover:-translate-y-0.5" : "cursor-not-allowed bg-white/30 text-white/80"
            }`}
          >
            <Icon name="i-video" className="h-4 w-4" />
            {t.joinable ? "Entrar a clase" : "Disponible 15 min antes"}
          </a>
        ) : (
          <div className="rounded-xl bg-white/15 px-4 py-3 text-center text-sm">
            El link se publica antes de la clase
          </div>
        )}
      </div>
    </div>
  );
}
