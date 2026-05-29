"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { useCollapsableClose } from "../_components/CollapsablePanel";
import { crearProgramaAction, type CrearState } from "./actions";

export function CrearProgramaForm({ defaultOrden }: { defaultOrden: number }) {
  const onClose = useCollapsableClose();
  const [state, formAction, pending] = useActionState<CrearState, FormData>(
    crearProgramaAction,
    {}
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.ok && <Alert variant="success">Programa creado correctamente.</Alert>}
      {state.error && <Alert variant="error">{state.error}</Alert>}

      <Input name="nombre" label="Nombre" placeholder="Ej. Nivelación" required />
      <Textarea name="descripcion" label="Descripción" rows={2} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Input name="target_grado" label="Grado objetivo" placeholder="Ej. 1°-3° Secundaria" />
        <Select
          name="modalidad"
          label="Modalidad"
          required
          defaultValue="ambas"
          options={[
            { value: "virtual", label: "Virtual" },
            { value: "presencial", label: "Presencial" },
            { value: "ambas", label: "Ambas" },
          ]}
        />
        <Input
          name="orden"
          type="number"
          label="Orden"
          defaultValue={defaultOrden}
          min={0}
          required
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" loading={pending}>
          Crear programa
        </Button>
      </div>
    </form>
  );
}
