import { Icon } from "@/components/ui/IconSprite";
import { SectionTag, SectionTitle } from "./SectionTag";
import { ConsultaForm } from "./ConsultaForm";

const FEATURES = [
  "Clases virtuales en vivo o presenciales en sede",
  "Acceso al portal del alumno con materiales y notas",
  "Sistema de monedas SMARTER para premiar el avance",
  "Reporte semanal a los padres de familia",
  "Atención personalizada uno a uno con tu coordinador",
];

export function ConsultaSection() {
  return (
    <section id="consulta" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-28">
          <SectionTag icon="i-check">Consulta tu inscripción</SectionTag>
          <SectionTitle>Déjanos tus datos y te contactamos</SectionTitle>
          <p className="mt-4 max-w-md text-muted">
            Llena el formulario con tus datos. Un coordinador SMARTER te llama por WhatsApp en menos de 1 hora para resolver tus dudas y guiarte en el proceso de matrícula.
          </p>

          <ul className="mt-7 space-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-blue text-white">
                  <Icon name="i-check" className="h-3 w-3" />
                </span>
                <span className="text-ink">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border-[1.5px] border-border bg-canvas p-6 shadow-sm md:p-8">
          <h3 className="font-display text-2xl font-bold text-ink">Consulta tu inscripción</h3>
          <p className="mt-1 text-sm text-muted">Te respondemos en menos de 1 hora por WhatsApp.</p>
          <div className="mt-6">
            <ConsultaForm />
          </div>
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted">
            <Icon name="i-lock" className="h-3.5 w-3.5" />
            Tus datos están seguros. No compartimos información con terceros.
          </div>
        </div>
      </div>
    </section>
  );
}
