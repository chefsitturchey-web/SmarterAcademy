"use client";

import { useActionState } from "react";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { enrollAction, type EnrollState } from "../actions";

interface Props {
  cursoId: string;
  candidatos: { id: string; nombre: string; rolLabel: string }[];
}

export function MatricularForm({ cursoId, candidatos }: Props) {
  const [state, formAction, pending] = useActionState<EnrollState, FormData>(
    enrollAction,
    {}
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.ok && <Alert variant="success">Alumno matriculado correctamente.</Alert>}
      {state.error && <Alert variant="error">{state.error}</Alert>}

      <input type="hidden" name="curso_id" value={cursoId} />

      {candidatos.length === 0 ? (
        <Alert variant="info">
          No hay más alumnos disponibles. Crea nuevos usuarios desde /admin/usuarios.
        </Alert>
      ) : (
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[280px] flex-1">
            <Select
              name="alumno_id"
              label="Alumno"
              placeholder="Selecciona un alumno"
              required
              options={candidatos.map((c) => ({
                value: c.id,
                label: `${c.nombre} (${c.rolLabel})`,
              }))}
            />
          </div>
          <Button type="submit" loading={pending}>
            + Matricular
          </Button>
        </div>
      )}
    </form>
  );
}
