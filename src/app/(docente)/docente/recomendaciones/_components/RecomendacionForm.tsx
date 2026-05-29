"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { publicarRecomendacionAction, type RecomendacionState } from "../actions";

interface Props {
  alumnos: { id: string; nombre: string }[];
  cursos: { id: string; nombre: string }[];
  defaultSemana: string;
}

export function RecomendacionForm({ alumnos, cursos, defaultSemana }: Props) {
  const [state, formAction, pending] = useActionState<RecomendacionState, FormData>(
    publicarRecomendacionAction,
    {}
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      toast.success("Recomendación publicada", {
        description: "El alumno la verá en su portal al refrescar.",
      });
      formRef.current?.reset();
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <Select
        name="alumno_id"
        label="Alumno"
        required
        placeholder="Selecciona un alumno"
        options={alumnos.map((a) => ({ value: a.id, label: a.nombre }))}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          name="curso_id"
          label="Curso (opcional)"
          placeholder="General (sin curso)"
          options={cursos.map((c) => ({ value: c.id, label: c.nombre }))}
        />
        <Input
          name="semana_inicio"
          type="date"
          label="Semana del"
          defaultValue={defaultSemana}
          required
        />
      </div>

      <Textarea
        name="contenido"
        label="Recomendación semanal"
        placeholder="Ej. Esta semana noté un buen avance en el tema de factorización. Para la próxima clase te recomiendo repasar los ejercicios 5 al 10 de la separata. ¡Sigue así!"
        rows={6}
        required
      />

      <Button type="submit" loading={pending} className="w-full">
        Publicar recomendación
      </Button>
    </form>
  );
}
