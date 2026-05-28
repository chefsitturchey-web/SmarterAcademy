import { Icon, type IconName } from "@/components/ui/IconSprite";
import { SectionTag, SectionTitle, SectionSubtitle, SectionHead } from "./SectionTag";

const PASOS: { num: number; icon: IconName; title: string; text: string }[] = [
  {
    num: 1,
    icon: "i-clipboard",
    title: "Consulta tu inscripción",
    text: "Llena el formulario con los datos del alumno y el programa que prefieres. Toma menos de 3 minutos.",
  },
  {
    num: 2,
    icon: "i-chat",
    title: "Te contactamos",
    text: "Un coordinador SMARTER te llama por WhatsApp en menos de 1 hora para resolver dudas y darte toda la información.",
  },
  {
    num: 3,
    icon: "i-card",
    title: "Eliges tu modalidad",
    text: "Definimos contigo el programa, modalidad (virtual o presencial), horario y forma de pago que mejor te acomoden.",
  },
  {
    num: 4,
    icon: "i-video",
    title: "¡Empieza a aprender!",
    text: "Accede al Portal del Alumno, conéctate a tus clases y descarga todos tus materiales.",
  },
];

export function ComoFuncionaSection() {
  return (
    <section id="como-funciona" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead>
          <SectionTag icon="i-spark">Proceso simple</SectionTag>
          <SectionTitle>Cómo funciona SMARTER</SectionTitle>
          <SectionSubtitle>
            En solo 4 pasos comienzas a recibir clases de calidad — virtuales o presenciales — desde el primer día.
          </SectionSubtitle>
        </SectionHead>

        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* línea conectora desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12%] right-[12%] top-[42px] hidden h-px bg-[linear-gradient(to_right,var(--pink)_50%,transparent_50%)] bg-[length:14px_1px] lg:block"
          />

          {PASOS.map((p) => (
            <div key={p.num} className="relative text-center">
              <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-pink-soft bg-white font-display text-3xl font-bold text-pink transition-all hover:rotate-[-5deg] hover:bg-gradient-to-br hover:from-pink hover:to-pink-light hover:text-white">
                {p.num}
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-pink text-white shadow-md">
                  <Icon name={p.icon} className="h-3.5 w-3.5" />
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
