"use client";

import { useState, useTransition } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Icon } from "@/components/ui/IconSprite";
import { createClient } from "@/lib/supabase/client";
import { uploadToBucket } from "@/lib/supabase/storage";
import { useCollapsableClose } from "../_components/CollapsablePanel";
import { crearMaterialAction } from "./actions";

export function CrearMaterialForm({ defaultOrden }: { defaultOrden: number }) {
  const onClose = useCollapsableClose();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  const fileMB = file ? (file.size / 1024 / 1024).toFixed(2) : null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setOk(false);

    const form = e.currentTarget;
    const fd = new FormData(form);

    if (!file) {
      setError("Selecciona un archivo PDF para subir");
      return;
    }

    try {
      setUploading(true);
      const supabase = createClient();
      const { publicUrl } = await uploadToBucket(supabase, "materiales-publicos", file, {
        folder: "uploads",
      });
      setUploading(false);

      fd.set("url_archivo", publicUrl);

      startTransition(async () => {
        const res = await crearMaterialAction({}, fd);
        if (res.error) {
          setError(res.error);
        } else if (res.ok) {
          setOk(true);
          form.reset();
          setFile(null);
        }
      });
    } catch (e) {
      setUploading(false);
      const msg = e instanceof Error ? e.message : "Error al subir el archivo";
      setError(`Upload falló: ${msg}`);
    }
  }

  const busy = uploading || pending;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {ok && <Alert variant="success">Material publicado correctamente.</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      <Input name="titulo" label="Título" placeholder="Ej. Operaciones combinadas" required />
      <Textarea name="descripcion" label="Descripción" rows={2} />

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
          Archivo PDF
        </label>
        <label
          className={
            "flex cursor-pointer items-center gap-4 rounded-xl border-[1.5px] border-dashed px-4 py-4 transition-colors " +
            (file ? "border-pink bg-pink-bg" : "border-border bg-canvas hover:border-pink-soft")
          }
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-soft text-pink">
            <Icon name="i-doc" className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            {file ? (
              <>
                <div className="truncate text-sm font-semibold text-ink">{file.name}</div>
                <div className="text-xs text-muted">{fileMB} MB · {file.type || "PDF"}</div>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-ink">Haz click para elegir un archivo</div>
                <div className="text-xs text-muted">PDF, máximo 20 MB</div>
              </>
            )}
          </div>
          <input
            type="file"
            accept="application/pdf,image/*,application/zip"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            disabled={busy}
          />
        </label>
        <p className="mt-1 text-[11px] text-muted">
          Se sube a Supabase Storage (bucket público). La URL queda asignada automáticamente.
        </p>
      </div>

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

      {/* url_archivo se inyecta vía FormData en submit */}
      <input type="hidden" name="url_archivo" value="" readOnly />

      <div className="flex items-center justify-between gap-2 pt-2">
        {busy && (
          <span className="text-xs text-muted">
            {uploading ? "Subiendo archivo…" : "Guardando…"}
          </span>
        )}
        <div className="ml-auto flex gap-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
          <Button type="submit" loading={busy}>
            Publicar material
          </Button>
        </div>
      </div>
    </form>
  );
}
