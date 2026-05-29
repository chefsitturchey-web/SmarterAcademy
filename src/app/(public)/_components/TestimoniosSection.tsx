import { getRepos } from "@/lib/repositories";
import { Icon } from "@/components/ui/IconSprite";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag, SectionTitle, SectionSubtitle, SectionHead } from "./SectionTag";

const DEFAULT_TESTIMONIOS = [
  { nombre: "María García", rol: "Madre de Luis · 6° Primaria", contenido: "Mi hijo pasó de 12 a 17 en matemática en un mes. Los profesores son muy pacientes y la mascota le encanta." },
  { nombre: "Carlos Mendoza", rol: "Padre de Ana · 3° Secundaria", contenido: "Excelente acompañamiento. Mi hija ya entró a Pre-Católica y el Banco SMARTER la motiva un montón." },
  { nombre: "Sofía Palacios", rol: "Alumna · 5° Secundaria", contenido: "Las clases son divertidas y los materiales muy claros. ¡Me encanta poder canjear monedas por skins!" },
];

const COLORS = [
  "from-pink to-pink-light",
  "from-blue to-indigo-500",
  "from-purple to-pink",
];

export async function TestimoniosSection() {
  const repos = await getRepos();
  const { data } = await repos.supabase
    .from("testimonios")
    .select("nombre, rol, contenido")
    .eq("activo", true)
    .order("orden");

  const items = (data && data.length > 0)
    ? data as { nombre: string; rol: string | null; contenido: string }[]
    : DEFAULT_TESTIMONIOS;

  return (
    <section id="testimonios" className="bg-canvas py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHead>
            <SectionTag icon="i-star">Padres y alumnos</SectionTag>
            <SectionTitle>Esto dicen las familias SMARTER</SectionTitle>
            <SectionSubtitle>
              Resultados reales de quienes confiaron en nosotros para acompañar el aprendizaje de sus hijos.
            </SectionSubtitle>
          </SectionHead>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 6).map((t, i) => (
            <Reveal key={t.nombre + i} index={i}>
              <article className="h-full rounded-3xl border-[1.5px] border-border bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="flex gap-1 text-yellow">
                {[...Array(5)].map((_, j) => (
                  <Icon key={j} name="i-star" className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink">&quot;{t.contenido}&quot;</p>
              <footer className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${COLORS[i % COLORS.length]} font-display text-base font-bold text-white`}
                >
                  {t.nombre[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">{t.nombre}</div>
                  {t.rol && <div className="text-xs text-muted">{t.rol}</div>}
                </div>
              </footer>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
