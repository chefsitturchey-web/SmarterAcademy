"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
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

  return (
    <form action={formAction} className="space-y-4">
      {state.ok && <Alert variant="success">Moneda asignada correctamente.</Alert>}
      {state.error && <Alert variant="error">{state.error}</Alert>}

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
                    ? "border-pink bg-pink-soft shadow-sm"
                    : "border-border bg-canvas hover:border-pink-soft")
                }
              >
                <Image src={MONEDA_AVATAR[t]} alt={MONEDA_LABEL[t]} width={48} height={48} className="h-12 w-12 object-contain" />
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
