import Image from "next/image";
import { Icon } from "@/components/ui/IconSprite";

export function CtaFinalSection() {
  return (
    <section className="bg-canvas py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-pink via-purple to-blue p-10 text-white md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 85% 25%, rgba(255,255,255,0.22), transparent 55%), radial-gradient(circle at 15% 85%, rgba(255,255,255,0.15), transparent 55%)",
            }}
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                ¿Listo para hacer brillar a tu hijo en SMARTER?
              </h2>
              <p className="mt-4 max-w-xl text-white/90">
                Conversemos sobre el programa ideal para él o ella. La consulta es gratis y sin compromiso.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#consulta"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-pink shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Consulta tu inscripción
                  <Icon name="i-arrow" className="h-4 w-4" />
                </a>
                <a
                  href="https://wa.me/51999888777"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-white/40 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/15"
                >
                  <Icon name="i-whatsapp" className="h-5 w-5" />
                  Hablar por WhatsApp
                </a>
              </div>
            </div>

            <div className="relative hidden h-48 md:block">
              <Image
                src="/recursos/mascota.png"
                alt="Mascota SMARTER"
                fill
                sizes="40vw"
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
