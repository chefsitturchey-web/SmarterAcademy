import { getRepos } from "@/lib/repositories";
import { Icon, type IconName } from "@/components/ui/IconSprite";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTag, SectionTitle, SectionSubtitle, SectionHead } from "./SectionTag";

const DEFAULT_MATERIALES = [
  { titulo: "Operaciones combinadas", grado: "5° Primaria", paginas: 24, url_archivo: "#" },
  { titulo: "Ecuaciones de 1° grado", grado: "1° Secundaria", paginas: 32, url_archivo: "#" },
  { titulo: "Tabla periódica explicada", grado: "3°-5° Secundaria", paginas: 12, url_archivo: "#" },
  { titulo: "Comprensión lectora", grado: "Secundaria", paginas: 28, url_archivo: "#" },
];

const ICONS: IconName[] = ["i-doc", "i-geo", "i-chart", "i-atom"];
const ACCENTS = ["bg-pink-soft text-pink", "bg-blue-soft text-blue", "bg-purple-soft text-purple", "bg-green-soft text-green"];

export async function MaterialesSection() {
  const repos = await getRepos();
  const { data } = await repos.supabase
    .from("materiales_publicos")
    .select("titulo, grado, paginas, url_archivo")
    .eq("activo", true)
    .order("orden");

  const items = (data && data.length > 0)
    ? data as { titulo: string; grado: string | null; paginas: number | null; url_archivo: string }[]
    : DEFAULT_MATERIALES;

  return (
    <section id="materiales" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHead>
            <SectionTag icon="i-download">100% gratis</SectionTag>
            <SectionTitle>Materiales de descarga gratuita</SectionTitle>
            <SectionSubtitle>
              Separatas, ejercicios y guías preparadas por nuestros docentes. Descárgalas sin registro.
            </SectionSubtitle>
          </SectionHead>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 8).map((m, i) => (
            <Reveal key={m.titulo} index={i}>
              <a
                href={m.url_archivo}
                className="group block h-full rounded-3xl border-[1.5px] border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-pink hover:shadow-md"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 group-hover:rotate-[-4deg] ${ACCENTS[i % ACCENTS.length]}`}>
                  <Icon name={ICONS[i % ICONS.length]} className="h-7 w-7" />
                </div>
                <h4 className="mt-5 font-display text-base font-semibold text-ink">{m.titulo}</h4>
                <div className="mt-1 text-xs text-muted">
                  PDF{m.paginas ? ` · ${m.paginas} páginas` : ""}{m.grado ? ` · ${m.grado}` : ""}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-pink transition-transform group-hover:translate-x-1">
                  <Icon name="i-download" className="h-3.5 w-3.5" />
                  Descargar PDF
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
