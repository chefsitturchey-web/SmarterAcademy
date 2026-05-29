"use client";

import { createContext, useContext, useState } from "react";
import { Button } from "@/components/ui/Button";

/**
 * Wrapper genérico para los formularios de creación del CMS.
 *
 * El form hijo puede pedir `useCollapsableClose()` para llamar a
 * close() (p.ej. desde un botón Cancelar o tras un submit exitoso).
 * Usamos Context y NO función-as-children porque eso último no se
 * puede serializar en el boundary Server → Client en RSC.
 */
const CloseCtx = createContext<() => void>(() => {});

export function useCollapsableClose() {
  return useContext(CloseCtx);
}

export function CollapsablePanel({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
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
      <CloseCtx.Provider value={close}>{children}</CloseCtx.Provider>
    </div>
  );
}
