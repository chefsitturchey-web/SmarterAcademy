"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Alert } from "@/components/ui/Alert";
import { cn } from "@/lib/utils/cn";
import {
  crearCursoAction,
  editarCursoAction,
  type CrearCursoState,
} from "../actions";

interface Option { value: string; label: string }
interface Props {
  programas: Option[];
  docentes: Option[];
  initial?: {
    id?: string;
    nombre?: string;
    descripcion?: string;
    programa_id?: string | null;
    docente_id?: string | null;
    color?: string;
  };
  /** Si initial.id está presente, renderiza inline (edición). */
  mode?: "crear" | "editar";
  onClose?: () => void;
}

const COLORS = ["#ff1f8f", "#2b6cf6", "#8b5cf6", "#10b981", "#f97316", "#ec4899", "#3b82f6", "#facc15"];

export function CursoFormPanel({
  programas,
  docentes,
  initial,
  mode = "crear",
  onClose,
}: Props) {
  const [color, setColor] = useState(initial?.color ?? COLORS[0]);
  const action = mode === "editar" ? editarCursoAction : crearCursoAction;
  const [state, formAction, pending] = useActionState<CrearCursoState, FormData>(action, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.ok && (
        <Alert variant="success">
          {mode === "editar" ? "Curso actualizado." : "Curso creado correctamente."}
        </Alert>
      )}
      {state.error && <Alert variant="error">{state.error}</Alert>}

      {initial?.id && <input type="hidden" name="id" value={initial.id} />}

      <Input
        name="nombre"
        label="Nombre del curso"
        placeholder="Ej. Matemática · Álgebra"
        defaultValue={initial?.nombre}
        required
      />

      <Textarea
        name="descripcion"
        label="Descripción (opcional)"
        rows={2}
        defaultValue={initial?.descripcion ?? ""}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          name="programa_id"
          label="Programa"
          placeholder="—"
          options={programas}
          defaultValue={initial?.programa_id ?? ""}
        />
        <Select
          name="docente_id"
          label="Docente asignado"
          placeholder="Sin asignar"
          options={docentes}
          defaultValue={initial?.docente_id ?? ""}
        />
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted">
          Color del curso
        </label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={cn(
                "h-9 w-9 rounded-xl ring-offset-2 transition-all",
                color === c && "ring-2 ring-ink"
              )}
              style={{ background: c }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        <input type="hidden" name="color" value={color} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        {onClose && (
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
        )}
        <Button type="submit" loading={pending}>
          {mode === "editar" ? "Guardar cambios" : "Crear curso"}
        </Button>
      </div>
    </form>
  );
}
