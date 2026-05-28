"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CursoFormPanel } from "./CursoFormPanel";

interface Option { value: string; label: string }

export function CrearCursoPanel({
  programas,
  docentes,
}: {
  programas: Option[];
  docentes: Option[];
}) {
  const [open, setOpen] = useState(false);
  if (!open) return <Button onClick={() => setOpen(true)}>+ Crear curso</Button>;
  return (
    <div className="rounded-3xl border-[1.5px] border-border bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Crear nuevo curso</h3>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-sm text-muted hover:text-ink"
        >
          ✕ Cerrar
        </button>
      </div>
      <CursoFormPanel
        programas={programas}
        docentes={docentes}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
