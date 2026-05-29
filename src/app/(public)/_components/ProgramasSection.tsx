import { getRepos } from "@/lib/repositories";
import { Icon, type IconName } from "@/components/ui/IconSprite";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag, SectionTitle, SectionSubtitle, SectionHead } from "./SectionTag";

/** Programas por defecto si la BD aún no tiene nada. */
const DEFAULT_PROGRAMAS: { nombre: string; descripcion: string; target_grado: string }[] = [
  { nombre: "Nivelación", descripcion: "Reforzamos las bases para que el alumno no se quede atrás. Ideal si llegan con vacíos.", target_grado: "Para refuerzo escolar" },
  { nombre: "Reforzamiento", descripcion: "Apoyo escolar continuo durante el año académico.", target_grado: "Primaria y Secundaria" },
  { nombre: "Avanzado", descripcion: "Para alumnos con base sólida que buscan profundizar.", target_grado: "Secundaria" },
  { nombre: "Círculo SMARTER", descripcion: "Programa intensivo de élite académica.", target_grado: "4° - 5° Secundaria" },
  { nombre: "Ciclo Anual", descripcion: "Acompañamiento integral todo el año.", target_grado: "Secundaria" },
  { nombre: "Clases Particulares", descripcion: "Atención uno a uno personalizada.", target_grado: "Todos los grados" },
];

const ICONS: IconName[] = ["i-spark", "i-flame", "i-rocket", "i-target", "i-calendar", "i-user"];

export async function ProgramasSection() {
  const repos = await getRepos();
  const { data } = await repos.supabase
    .from("programas")
    .select("nombre, descripcion, target_grado")
    .eq("activo", true)
    .order("orden");

  const programas = (data && data.length > 0)
    ? data as { nombre: string; descripcion: string | null; target_grado: string | null }[]
    : DEFAULT_PROGRAMAS;

  return (
    <section id="programas" className="bg-canvas py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHead>
            <SectionTag icon="i-spark">Nuestros programas</SectionTag>
            <SectionTitle>Elige el programa que más se adapta a ti</SectionTitle>
            <SectionSubtitle>
              Diseñados para cada nivel y necesidad. Nuestros docentes evalúan al alumno y lo ubican en el programa ideal.
            </SectionSubtitle>
          </SectionHead>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programas.map((p, i) => (
            <Reveal key={p.nombre} index={i}>
              <article className="group h-full rounded-3xl border-[1.5px] border-border bg-white p-7 transition-all hover:-translate-y-1 hover:border-pink-soft hover:shadow-md">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-pink-light text-white shadow-md transition-transform group-hover:scale-110 group-hover:rotate-[-4deg]">
                  <Icon name={ICONS[i % ICONS.length]} className="h-7 w-7" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wide text-pink">
                  {p.target_grado ?? "Todos los niveles"}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">{p.nombre}</h3>
                <p className="mt-2 text-sm text-muted">{p.descripcion}</p>
                <a
                  href="#consulta"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-pink transition-all group-hover:translate-x-1"
                >
                  Más información <Icon name="i-arrow" className="h-3.5 w-3.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
