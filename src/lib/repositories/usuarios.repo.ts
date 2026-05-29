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
    const map = new Map<string, Usuario>();
    rows.forEach((r) => map.set(r.alumno.id, r.alumno));
    return Array.from(map.values());
  }

  /**
   * Como listAlumnosDelDocente, pero con stats agregadas por alumno.
   * Usa batch queries (1 por métrica) y agrega en JS para evitar N+1.
   */
  async listAlumnosConStatsDelDocente(docenteId: string): Promise<AlumnoConStats[]> {
    // 1) Inscripciones del docente: alumno → cursos
    const { data: inscData, error: inscErr } = await this.supabase
      .from("inscripciones")
      .select(
        `alumno_id,
         alumno:usuarios!inscripciones_alumno_id_fkey(*),
         curso:cursos!inner(id, nombre, color, docente_id)`
      )
      .eq("curso.docente_id", docenteId);
    if (inscErr) throw inscErr;

    type InscRow = {
      alumno_id: string;
      alumno: Usuario;
      curso: { id: string; nombre: string; color: string };
    };
    const insc = (inscData ?? []) as unknown as InscRow[];
    if (insc.length === 0) return [];

    // Agrupar alumno + cursos del docente
    const byAlumno = new Map<string, { alumno: Usuario; cursos: { id: string; nombre: string; color: string }[] }>();
    for (const row of insc) {
      const existing = byAlumno.get(row.alumno_id);
      if (existing) {
        existing.cursos.push(row.curso);
      } else {
        byAlumno.set(row.alumno_id, { alumno: row.alumno, cursos: [row.curso] });
      }
    }
    const alumnoIds = Array.from(byAlumno.keys());

    // 2) Asistencias agregadas: por alumno cuenta presentes/tardes/faltas
    //    Filtramos a clases de cursos del docente
    const { data: asistData } = await this.supabase
      .from("asistencias")
      .select("alumno_id, estado, clase:clases!inner(curso:cursos!inner(docente_id))")
      .in("alumno_id", alumnoIds)
      .eq("clase.curso.docente_id", docenteId);

    const asistMap = new Map<string, { total: number; ok: number }>();
    ((asistData ?? []) as unknown as { alumno_id: string; estado: string }[]).forEach((a) => {
      const cur = asistMap.get(a.alumno_id) ?? { total: 0, ok: 0 };
      cur.total += 1;
      if (a.estado === "presente" || a.estado === "tarde") cur.ok += 1;
      asistMap.set(a.alumno_id, cur);
    });

    // 3) Autoevaluaciones promedio (solo de clases del docente)
    const { data: autoData } = await this.supabase
      .from("autoevaluaciones")
      .select("alumno_id, porcentaje, clase:clases!inner(curso:cursos!inner(docente_id))")
      .in("alumno_id", alumnoIds)
      .eq("clase.curso.docente_id", docenteId);

    const autoMap = new Map<string, { sum: number; count: number }>();
    ((autoData ?? []) as unknown as { alumno_id: string; porcentaje: number }[]).forEach((a) => {
      const cur = autoMap.get(a.alumno_id) ?? { sum: 0, count: 0 };
      cur.sum += a.porcentaje;
      cur.count += 1;
      autoMap.set(a.alumno_id, cur);
    });

    // 4) Monedas que YO le di a cada alumno (sumadas)
    const { data: monedasData } = await this.supabase
      .from("monedas_movimientos")
      .select("alumno_id, cantidad")
      .in("alumno_id", alumnoIds)
      .eq("asignado_por", docenteId)
      .gt("cantidad", 0);

    const monedasMap = new Map<string, number>();
    ((monedasData ?? []) as unknown as { alumno_id: string; cantidad: number }[]).forEach((m) => {
      monedasMap.set(m.alumno_id, (monedasMap.get(m.alumno_id) ?? 0) + m.cantidad);
    });

    // 5) Componer
    return Array.from(byAlumno.entries()).map(([id, { alumno, cursos }]) => {
      const asist = asistMap.get(id);
      const auto = autoMap.get(id);
      return {
        alumno,
        cursos,
        asistencia_pct: asist && asist.total > 0 ? Math.round((asist.ok / asist.total) * 100) : null,
        asistencia_total: asist?.total ?? 0,
        autoeval_pct: auto && auto.count > 0 ? Math.round(auto.sum / auto.count) : null,
        autoeval_count: auto?.count ?? 0,
        monedas_recibidas: monedasMap.get(id) ?? 0,
      };
    }).sort((a, b) => a.alumno.apellidos.localeCompare(b.alumno.apellidos));
  }
}

export interface AlumnoConStats {
  alumno: Usuario;
  cursos: { id: string; nombre: string; color: string }[];
  asistencia_pct: number | null;
  asistencia_total: number;
  autoeval_pct: number | null;
  autoeval_count: number;
  monedas_recibidas: number;
}
