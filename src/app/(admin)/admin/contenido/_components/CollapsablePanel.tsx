"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

/**
 * Wrapper genérico para los formularios de creación del CMS.
 * Renderiza un botón compacto que abre un panel con el form dentro.
 */
export function CollapsablePanel({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: (close: () => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  if (!open) {
    return <Button onClick={() => setOpen(true)}>{label}</Button>;
  }

  return (
    <div className="rounded-3xl border-[1.5px] border-border bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <button
          type="button"
          onClick={close}
          className="text-sm text-muted hover:text-ink"
        >
          ✕ Cerrar
        </button>
      </div>
      {children(close)}
    </div>
  );
}
