"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { useCollapsableClose } from "../_components/CollapsablePanel";
import { crearTestimonioAction, type CrearState } from "./actions";

export function CrearTestimonioForm({ defaultOrden }: { defaultOrden: number }) {
  const onClose = useCollapsableClose();
  const [state, formAction, pending] = useActionState<CrearState, FormData>(
    crearTestimonioAction,
    {}
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.ok && <Alert variant="success">Testimonio publicado.</Alert>}
      {state.error && <Alert variant="error">{state.error}</Alert>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="nombre" label="Nombre" placeholder="María García" required />
        <Input
          name="rol"
          label="Rol (opcional)"
          placeholder="Madre de Luis · 6° Primaria"
        />
      </div>

      <Textarea
        name="contenido"
        label="Testimonio"
        rows={4}
        placeholder="Mi hijo pasó de 12 a 17 en matemática en un mes..."
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="avatar_url"
          type="url"
          label="URL de avatar (opcional)"
          placeholder="https://..."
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
          Publicar testimonio
        </Button>
      </div>
    </form>
  );
}
