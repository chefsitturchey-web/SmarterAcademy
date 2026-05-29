"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { crearMaterialAction, type CrearState } from "./actions";

export function CrearMaterialForm({
  defaultOrden,
  onClose,
}: {
  defaultOrden: number;
  onClose: () => void;
}) {
  const [state, formAction, pending] = useActionState<CrearState, FormData>(
    crearMaterialAction,
    {}
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.ok && <Alert variant="success">Material publicado correctamente.</Alert>}
      {state.error && <Alert variant="error">{state.error}</Alert>}

      <Input name="titulo" label="Título" placeholder="Ej. Operaciones combinadas" required />
      <Textarea name="descripcion" label="Descripción" rows={2} />

      <Input
        name="url_archivo"
        type="url"
        label="URL del archivo"
        placeholder="https://...supabase.co/storage/...pdf"
        required
      />
      <p className="text-xs text-muted">
        Sube primero el PDF a Supabase Storage o a cualquier host (Drive público, S3), copia el link
        y pégalo aquí.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <Input name="grado" label="Grado" placeholder="Ej. 5° Primaria" />
        <Input name="paginas" type="number" label="Páginas" min={1} />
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
          Publicar material
        </Button>
      </div>
    </form>
  );
}
