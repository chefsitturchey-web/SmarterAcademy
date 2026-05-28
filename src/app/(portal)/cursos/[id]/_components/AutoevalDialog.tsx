"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { Alert } from "@/components/ui/Alert";
import { cn } from "@/lib/utils/cn";
import { registrarAutoevalAction, type AutoevalState } from "../actions";

interface Props {
  claseId: string;
  claseTitulo: string;
  porcentajeActual: number | null;
  comentarioActual: string | null;
}

const COLORS = (p: number) =>
  p >= 80 ? "from-green to-emerald-600"
  : p >= 60 ? "from-blue to-indigo-600"
  : p >= 40 ? "from-yellow to-orange"
  : "from-red-400 to-red-600";

export function AutoevalDialog({
  claseId,
  claseTitulo,
  porcentajeActual,
  comentarioActual,
}: Props) {
  const [open, setOpen] = useState(false);
  const [porcentaje, setPorcentaje] = useState(porcentajeActual ?? 70);
  const [state, formAction, pending] = useActionState<AutoevalState, FormData>(
    registrarAutoevalAction,
    {}
  );

  if (!open) {
    return (
      <Button
        type="button"
        size="sm"
        variant={porcentajeActual !== null ? "secondary" : "primary"}
        onClick={() => setOpen(true)}
      >
        {porcentajeActual !== null ? `Editar (${porcentajeActual}%)` : "Calificar"}
      </Button>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">Autoevaluación</h3>
            <p className="text-xs text-muted">{claseTitulo}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-muted hover:text-ink"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        {state.ok ? (
          <Alert variant="success">
            ¡Listo! Tu autoevaluación quedó guardada.
            <div className="mt-3">
              <Button size="sm" onClick={() => setOpen(false)}>Cerrar</Button>
            </div>
          </Alert>
        ) : (
          <form action={formAction} className="space-y-4">
            {state.error && <Alert variant="error">{state.error}</Alert>}
            <input type="hidden" name="clase_id" value={claseId} />

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted">
                ¿Cuánto crees que aprendiste?
              </label>
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl font-bold text-ink">{porcentaje}%</span>
                <div className="flex-1 pb-2">
                  <input
                    type="range"
                    name="porcentaje"
                    min={0}
                    max={100}
                    step={5}
                    value={porcentaje}
                    onChange={(e) => setPorcentaje(Number(e.target.value))}
                    className="w-full accent-pink"
                  />
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-canvas">
                    <div
                      className={cn("h-full rounded-full bg-gradient-to-r transition-all", COLORS(porcentaje))}
                      style={{ width: `${porcentaje}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <Textarea
              name="comentario"
              label="¿Qué te quedó claro o pendiente? (opcional)"
              rows={3}
              defaultValue={comentarioActual ?? ""}
            />

            <div className="flex justify-end gap-2 pt-1">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" loading={pending}>
                Guardar
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
