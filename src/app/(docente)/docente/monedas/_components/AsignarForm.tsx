"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { MONEDA_AVATAR, MONEDA_LABEL } from "@/lib/constants/monedas";
import type { MonedaTipo } from "@/types/database";
import { asignarMonedasAction, type AsignarState } from "../actions";

interface Props {
  alumnos: { id: string; nombre: string }[];
}

const TIPOS: MonedaTipo[] = ["circulo", "triangulo", "cuadrado", "jefe"];

export function AsignarForm({ alumnos }: Props) {
  const [state, formAction, pending] = useActionState<AsignarState, FormData>(
    asignarMonedasAction,
    {}
  );
  const [tipo, setTipo] = useState<MonedaTipo>("circulo");
  const formRef = useRef<HTMLFormElement>(null);

  // Notificar resultado y resetear el form al success
  useEffect(() => {
    if (state.ok) {
      toast.success(`Moneda ${MONEDA_LABEL[tipo]} entregada`);
      formRef.current?.reset();
    } else if (state.error) {
      toast.error(state.error);
    }
    // Solo reaccionamos al cambio del state, no del tipo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <Select
        name="alumno_id"
        label="Alumno"
        required
        placeholder="Selecciona un alumno"
        options={alumnos.map((a) => ({ value: a.id, label: a.nombre }))}
      />

      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted">
          Moneda a entregar
        </label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TIPOS.map((t) => {
            const active = tipo === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTipo(t)}
                className={
                  "flex flex-col items-center gap-1 rounded-2xl border-[1.5px] p-3 transition-all " +
                  (active
                    ? "border-pink bg-pink-soft shadow-sm scale-[1.02]"
                    : "border-border bg-canvas hover:border-pink-soft")
                }
              >
                <Image
                  src={MONEDA_AVATAR[t]}
                  alt={MONEDA_LABEL[t]}
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
                <span className="text-xs font-bold">{MONEDA_LABEL[t]}</span>
              </button>
            );
          })}
        </div>
        <input type="hidden" name="tipo_moneda" value={tipo} />
      </div>

      <Input
        name="cantidad"
        type="number"
        label="Cantidad"
        defaultValue={1}
        min={1}
        max={50}
        required
      />

      <Textarea
        name="motivo"
        label="Motivo"
        placeholder="Ej. Excelente participación en la clase de hoy"
        required
        rows={2}
      />

      <Button type="submit" loading={pending} className="w-full">
        Entregar {MONEDA_LABEL[tipo]}
      </Button>
    </form>
  );
}
