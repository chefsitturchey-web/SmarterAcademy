import type { SupabaseClient } from "@supabase/supabase-js";
import type { ConsultaInscripcion, Modalidad } from "@/types/database";

export class ConsultasRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  /**
   * Inserción pública (sin auth). La política RLS
   * `consultas_anyone_insert` permite el insert con `with check (true)`.
   */
  async create(args: {
    alumnoNombre: string;
    grado?: string;
    programaInteres?: string;
    modalidad: Modalidad;
    apoderadoNombre?: string;
    whatsapp: string;
    email?: string;
    comentario?: string;
  }): Promise<string> {
    const { data, error } = await this.supabase
      .from("consultas_inscripcion")
      .insert({
        alumno_nombre: args.alumnoNombre,
        grado: args.grado ?? null,
        programa_interes: args.programaInteres ?? null,
        modalidad: args.modalidad,
        apoderado_nombre: args.apoderadoNombre ?? null,
        whatsapp: args.whatsapp,
        email: args.email ?? null,
        comentario: args.comentario ?? null,
      })
      .select("id")
      .single();
    if (error) throw error;
    return data!.id as string;
  }

  async list(atendido?: boolean): Promise<ConsultaInscripcion[]> {
    let q = this.supabase
      .from("consultas_inscripcion")
      .select("*")
      .order("created_at", { ascending: false });
    if (atendido !== undefined) q = q.eq("atendido", atendido);
    const { data, error } = await q;
    if (error) throw error;
    return (data ?? []) as ConsultaInscripcion[];
  }

  async marcarAtendido(id: string, atendidoPor: string): Promise<void> {
    const { error } = await this.supabase
      .from("consultas_inscripcion")
      .update({
        atendido: true,
        atendido_por: atendidoPor,
        atendido_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) throw error;
  }
}
