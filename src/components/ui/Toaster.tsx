"use client";

import { Toaster as SonnerToaster } from "sonner";

/**
 * Toast global de la app. Se monta una sola vez en el root layout.
 *
 * Uso desde cualquier client component:
 *   import { toast } from "sonner";
 *   toast.success("Material publicado");
 *   toast.error("Algo falló");
 *
 * Para notificar el resultado de un Server Action sin redirect,
 * el action puede devolver { ok, message } y el form llama
 * toast.success/error en su efecto.
 */
export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: "Plus Jakarta Sans, sans-serif",
          borderRadius: "14px",
        },
      }}
    />
  );
}
