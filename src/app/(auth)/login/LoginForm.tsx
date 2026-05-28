"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginAction, type LoginState } from "./actions";

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(loginAction, {});
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="w-full max-w-md">
      <h2 className="font-display text-3xl font-bold text-ink">Iniciar sesión</h2>
      <p className="mt-1 mb-7 text-sm text-muted">
        Ingresa con el correo institucional que te entregó la academia.
      </p>

      {state.error && (
        <div className="mb-4 rounded-xl border-[1.5px] border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <input type="hidden" name="next" value={next ?? ""} />

      <div className="space-y-4">
        <Input
          name="email"
          type="email"
          label="Correo institucional"
          placeholder="tunombre@academiasmarter.com"
          autoComplete="email"
          required
        />

        <Input
          name="password"
          type={showPassword ? "text" : "password"}
          label="Contraseña"
          placeholder="••••••••"
          autoComplete="current-password"
          required
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-xs font-semibold text-muted"
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          }
        />
      </div>

      <div className="my-5 flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-muted">
          <input type="checkbox" defaultChecked className="accent-pink" />
          Recordarme
        </label>
        <Link href="#" className="font-semibold text-pink hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" loading={pending} className="w-full">
        Ingresar al portal
      </Button>

      <p className="mt-6 text-center text-sm text-muted">
        ¿No eres alumno todavía?{" "}
        <Link href="/#consulta" className="font-semibold text-pink">
          Consulta tu inscripción
        </Link>
      </p>
    </form>
  );
}
