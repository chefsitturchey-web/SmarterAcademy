"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/IconSprite";

/**
 * Error boundary del área del portal. React 19 + Next 15 muestra
 * esto cuando un Server Component lanza una excepción no manejada.
 */
export default function PortalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[portal/error]", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="max-w-md rounded-3xl border-[1.5px] border-border bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-soft text-pink">
          <Icon name="i-close" className="h-8 w-8" />
        </div>
        <h2 className="font-display text-xl font-bold text-ink">Ups, algo se rompió</h2>
        <p className="mt-2 text-sm text-muted">
          Tu sesión está bien — solo no pudimos cargar esta vista. Intenta otra vez.
        </p>
        {error.digest && (
          <p className="mt-3 font-mono text-[11px] text-muted-light">
            ref: {error.digest}
          </p>
        )}
        <Button onClick={reset} className="mt-6">
          Reintentar
        </Button>
      </div>
    </div>
  );
}
