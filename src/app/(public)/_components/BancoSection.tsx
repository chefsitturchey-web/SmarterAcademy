import Image from "next/image";
import { SectionTag, SectionTitle } from "./SectionTag";
import { Reveal } from "@/components/ui/Reveal";
import { MONEDA_AVATAR } from "@/lib/constants/monedas";

const MONEDAS = [
  { tipo: "circulo" as const, nombre: "Círculo", desc: "Moneda base · La primera del banco" },
  { tipo: "triangulo" as const, nombre: "Triángulo", desc: "Vale 2 Círculos" },
  { tipo: "cuadrado" as const, nombre: "Cuadrado", desc: "Vale 2 Triángulos" },
  { tipo: "jefe" as const, nombre: "Jefe", desc: "Vale 2 Cuadrados · La más codiciada" },
];

export function BancoSection() {
  return (
    <section id="banco" className="overflow-hidden bg-gradient-to-br from-pink-bg via-white to-blue-soft py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <SectionTag icon="i-star">Lo más divertido</SectionTag>
          <SectionTitle>Banco SMARTER y Monedas SMARTER</SectionTitle>
          <p className="mt-4 max-w-md text-muted">
            Aprender en SMARTER tiene recompensa. Cada vez que el alumno avanza, participa o destaca en clase, recibe Monedas SMARTER de su docente. Las acumula en su Banco SMARTER y luego las canjea por skins, stickers y premios.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {MONEDAS.map((m, i) => (
              <Reveal key={m.tipo} index={i}>
                <div className="group flex items-center gap-3 rounded-2xl border-[1.5px] border-border bg-white p-3 shadow-sm transition-all hover:-translate-y-1 hover:border-pink-soft hover:shadow-md">
                  <Image
                    src={MONEDA_AVATAR[m.tipo]}
                    alt={m.nombre}
                    width={60}
                    height={60}
                    className="h-14 w-14 flex-shrink-0 object-contain transition-transform group-hover:scale-110 group-hover:rotate-[-6deg]"
                  />
                  <div className="min-w-0">
                    <div className="font-display text-base font-bold text-ink">{m.nombre}</div>
                    <div className="text-xs text-muted">{m.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <Image
            src="/recursos/banco Smarter.png"
            alt="Banco SMARTER"
            width={720}
            height={360}
            className="w-full max-w-[720px] rounded-3xl shadow-[0_24px_50px_rgba(139,92,246,0.22),_0_8px_16px_rgba(43,108,246,0.1)] transition-transform hover:-translate-y-1.5 hover:scale-[1.01]"
          />
        </Reveal>
      </div>
    </section>
  );
}
