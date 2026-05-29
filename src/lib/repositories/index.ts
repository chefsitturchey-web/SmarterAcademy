/**
 * Factoría de repositorios.
 *
 * Uso desde un Server Component:
 *   const repos = await getRepos();
 *   const cursos = await repos.cursos.listMine(userId);
 *
 * Centraliza la creación del cliente Supabase y la inyección,
 * facilitando tests (basta con pasar un cliente mock al constructor).
 */
import { createClient } from "@/lib/supabase/server";
import { CursosRepo } from "./cursos.repo";
import { ClasesRepo } from "./clases.repo";
import { MonedasRepo } from "./monedas.repo";
import { RecomendacionesRepo } from "./recomendaciones.repo";
import { AsistenciasRepo } from "./asistencias.repo";
import { UsuariosRepo } from "./usuarios.repo";
import { ConsultasRepo } from "./consultas.repo";
import { MaterialesRepo } from "./materiales.repo";
import { AutoevaluacionesRepo } from "./autoevaluaciones.repo";
import {
  ProgramasRepo,
  MaterialesPublicosRepo,
  TestimoniosRepo,
} from "./contenido.repo";
import { InscripcionesRepo } from "./inscripciones.repo";
import { CanjesRepo } from "./canjes.repo";

export async function getRepos() {
  const supabase = await createClient();
  return {
    supabase,
    cursos: new CursosRepo(supabase),
    clases: new ClasesRepo(supabase),
    monedas: new MonedasRepo(supabase),
    recomendaciones: new RecomendacionesRepo(supabase),
    asistencias: new AsistenciasRepo(supabase),
    usuarios: new UsuariosRepo(supabase),
    consultas: new ConsultasRepo(supabase),
    materiales: new MaterialesRepo(supabase),
    autoevaluaciones: new AutoevaluacionesRepo(supabase),
    programas: new ProgramasRepo(supabase),
    materialesPublicos: new MaterialesPublicosRepo(supabase),
    testimonios: new TestimoniosRepo(supabase),
    inscripciones: new InscripcionesRepo(supabase),
    canjes: new CanjesRepo(supabase),
  };
}

export type Repos = Awaited<ReturnType<typeof getRepos>>;
