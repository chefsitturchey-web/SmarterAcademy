import type { SupabaseClient } from "@supabase/supabase-js";
import type { Usuario, UserRole } from "@/types/database";

export interface UsuarioConApoderado extends Usuario {
  apoderado_principal?: { nombres: string; telefono: string | null } | null;
}

export interface UsuariosFilters {
  role?: UserRole;
  activo?: boolean;
  search?: string;
}

export class UsuariosRepo {
  constructor(private readonly supabase: SupabaseClient) {}

  async list(filters: UsuariosFilters = {}): Promise<Usuario[]> {
    let q = this.supabase.from("usuarios").select("*").order("created_at", { ascending: false });
    if (filters.role) q = q.eq("role", filters.role);
    if (filters.activo !== undefined) q = q.eq("activo", filters.activo);
    if (filters.search) {
      const s = `%${filters.search}%`;
      q = q.or(`nombres.ilike.${s},apellidos.ilike.${s},email.ilike.${s}`);
    }
    const { data, error } = await q;
    if (error) throw error;
    return (data ?? []) as Usuario[];
  }

  async getById(id: string): Promise<Usuario | null> {
    const { data } = await this.supabase
      .from("usuarios")
      .select("*")
      .eq("id", id)
      .single<Usuario>();
    return data;
  }

  /**
   * Crea el perfil en public.usuarios. Asume que el registro en
   * auth.users ya existe (lo crea Supabase Auth con
   * supabase.auth.admin.createUser desde un server action con
   * service role key).
   */
  async insertProfile(args: {
    id: string;
    email: string;
    nombres: string;
    apellidos: string;
    role: UserRole;
    grado?: string;
    telefono?: string;
  }): Promise<void> {
    const { error } = await this.supabase.from("usuarios").insert({
      id: args.id,
      email: args.email,
      nombres: args.nombres,
      apellidos: args.apellidos,
      role: args.role,
      grado: args.grado ?? null,
      telefono: args.telefono ?? null,
      activo: true,
    });
    if (error) throw error;
  }

  async setRole(userId: string, role: UserRole): Promise<void> {
    const { error } = await this.supabase
      .from("usuarios")
      .update({ role })
      .eq("id", userId);
    if (error) throw error;
  }

  async setActivo(userId: string, activo: boolean): Promise<void> {
    const { error } = await this.supabase
      .from("usuarios")
      .update({ activo })
      .eq("id", userId);
    if (error) throw error;
  }

  async listAlumnosDelDocente(docenteId: string): Promise<Usuario[]> {
    const { data, error } = await this.supabase
      .from("inscripciones")
      .select(
        `alumno:usuarios!inscripciones_alumno_id_fkey(*), curso:cursos!inner(docente_id)`
      )
      .eq("curso.docente_id", docenteId);
    if (error) throw error;
    const rows = (data ?? []) as unknown as { alumno: Usuario }[];
    // dedupe por id
    const map = new Map<string, Usuario>();
    rows.forEach((r) => map.set(r.alumno.id, r.alumno));
    return Array.from(map.values());
  }
}
