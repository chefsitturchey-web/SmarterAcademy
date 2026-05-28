"use client";

import { useActionState, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { crearUsuarioAction, type CrearUsuarioState } from "../actions";

const ROLES = [
  { value: "alumno_virtual", label: "Alumno · Virtual" },
  { value: "alumno_presencial", label: "Alumno · Presencial" },
  { value: "docente", label: "Docente" },
  { value: "coordinador", label: "Coordinador" },
  { value: "admin", label: "Administrador" },
];

const GRADOS = [
  "2° Primaria", "3° Primaria", "4° Primaria", "5° Primaria", "6° Primaria",
  "1° Secundaria", "2° Secundaria", "3° Secundaria", "4° Secundaria", "5° Secundaria",
];

export function CrearUsuarioForm() {
  const [state, formAction, pending] = useActionState<CrearUsuarioState, FormData>(
    crearUsuarioAction,
    {}
  );
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>+ Crear usuario</Button>
    );
  }

  return (
    <div className="rounded-3xl border-[1.5px] border-border bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Crear nuevo usuario</h3>
        <button type="button" onClick={() => setOpen(false)} className="text-sm text-muted hover:text-ink">
          ✕ Cerrar
        </button>
      </div>

      {state.ok && (
        <Alert variant="success" className="mb-4">
          Usuario creado correctamente. Comparte las credenciales con el usuario.
        </Alert>
      )}
      {state.error && <Alert variant="error" className="mb-4">{state.error}</Alert>}

      <form action={formAction} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input name="nombres" label="Nombres" required />
          <Input name="apellidos" label="Apellidos" required />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input name="email" type="email" label="Correo institucional" placeholder="usuario@academiasmarter.com" required />
          <Input name="password" type="text" label="Contraseña inicial" placeholder="Mínimo 8 caracteres" required />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select name="role" label="Rol" options={ROLES} required defaultValue="alumno_virtual" />
          <Select
            name="grado"
            label="Grado (alumnos)"
            placeholder="—"
            options={GRADOS.map((g) => ({ value: g, label: g }))}
          />
        </div>

        <Input name="telefono" type="tel" label="Teléfono (opcional)" />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button type="submit" loading={pending}>Crear usuario</Button>
        </div>
      </form>
    </div>
  );
}
