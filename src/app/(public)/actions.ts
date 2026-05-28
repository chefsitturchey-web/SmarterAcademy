"use server";

import { z } from "zod";
import { getRepos } from "@/lib/repositories";

const ConsultaSchema = z.object({
  alumno_nombre: z.string().min(2, "Ingresa el nombre del alumno"),
  grado: z.string().optional(),
  programa_interes: z.string().optional(),
  modalidad: z.enum(["virtual", "presencial", "ambas"]),
  apoderado_nombre: z.string().optional(),
  whatsapp: z.string().min(7, "Ingresa un número de WhatsApp válido"),
  email: z.string().email().optional().or(z.literal("")),
  comentario: z.string().optional(),
});

export type ConsultaState = { ok?: boolean; error?: string };

/**
 * Server action pública (sin auth). RLS permite el insert porque
 * la policy `consultas_anyone_insert` no exige sesión.
 */
export async function enviarConsultaAction(
  _prev: ConsultaState,
  formData: FormData
): Promise<ConsultaState> {
  const parsed = ConsultaSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message ?? "Revisa los datos" };
  }

  try {
    const repos = await getRepos();
    await repos.consultas.create({
      alumnoNombre: parsed.data.alumno_nombre,
      grado: parsed.data.grado,
      programaInteres: parsed.data.programa_interes,
      modalidad: parsed.data.modalidad,
      apoderadoNombre: parsed.data.apoderado_nombre,
      whatsapp: parsed.data.whatsapp,
      email: parsed.data.email || undefined,
      comentario: parsed.data.comentario,
    });
    return { ok: true };
  } catch (e) {
    console.error("[consulta]", e);
    return { error: "No se pudo enviar la consulta. Intenta nuevamente." };
  }
}
