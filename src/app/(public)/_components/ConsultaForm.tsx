"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { enviarConsultaAction, type ConsultaState } from "../actions";

const GRADOS = [
  "2° Primaria",
  "3° Primaria",
  "4° Primaria",
  "5° Primaria",
  "6° Primaria",
  "1° Secundaria",
  "2° Secundaria",
  "3° Secundaria",
  "4° Secundaria",
  "5° Secundaria",
];

const PROGRAMAS = [
  "Nivelación",
  "Reforzamiento",
  "Avanzado",
  "Círculo SMARTER",
  "Ciclo Anual",
  "Clases Particulares",
];

export function ConsultaForm() {
  const [state, formAction, pending] = useActionState<ConsultaState, FormData>(
    enviarConsultaAction,
    {}
  );

  if (state.ok) {
    return (
      <Alert variant="success" className="text-center">
        <strong className="block text-lg">¡Consulta enviada!</strong>
        Nuestro coordinador te contactará por WhatsApp en menos de 1 hora.
      </Alert>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.error && <Alert variant="error">{state.error}</Alert>}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="alumno_nombre" label="Nombre del alumno" placeholder="Luis Pérez" required />
        <Select
          name="grado"
          label="Grado"
          placeholder="Selecciona"
          options={GRADOS.map((g) => ({ value: g, label: g }))}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          name="programa_interes"
          label="Programa de interés"
          placeholder="Elige un programa"
          options={PROGRAMAS.map((p) => ({ value: p, label: p }))}
        />
        <Select
          name="modalidad"
          label="Modalidad"
          required
          options={[
            { value: "virtual", label: "Virtual (en vivo)" },
            { value: "presencial", label: "Presencial (en sede)" },
            { value: "ambas", label: "Ambas / Sin preferencia" },
          ]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="apoderado_nombre" label="Nombre del apoderado" placeholder="María García" />
        <Input name="whatsapp" type="tel" label="WhatsApp" placeholder="999 888 777" required />
      </div>

      <Input name="email" type="email" label="Correo (opcional)" placeholder="tu@correo.com" />
      <Textarea name="comentario" label="Comentario (opcional)" rows={3} placeholder="¿Hay algo que debamos saber?" />

      <Button type="submit" loading={pending} className="w-full">
        Enviar consulta
      </Button>
      <p className="text-center text-xs text-muted">
        Tus datos están seguros. No compartimos información con terceros.
      </p>
    </form>
  );
}
