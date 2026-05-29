"use client";

import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/ui/IconSprite";
import { Reveal } from "@/components/ui/Reveal";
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

// Curva suave igual que en el resto del landing
const EASE = [0.16, 1, 0.3, 1] as const;
const STEP_DELAY = 0.22;

export function ComoFuncionaSection() {
  return (
    <section id="como-funciona" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHead>
            <SectionTag icon="i-spark">Proceso simple</SectionTag>
            <SectionTitle>Cómo funciona SMARTER</SectionTitle>
            <SectionSubtitle>
              En solo 4 pasos comienzas a recibir clases de calidad — virtuales o presenciales — desde el primer día.
            </SectionSubtitle>
          </SectionHead>
        </Reveal>

        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/*
            Línea conectora del "camino". Se dibuja de izquierda a derecha
            cuando la sección entra al viewport (scaleX origin-left).
            Coincide con la duración del stagger total: PASOS * STEP_DELAY.
          */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-[12%] right-[12%] top-[42px] hidden h-px origin-left bg-[linear-gradient(to_right,var(--pink)_50%,transparent_50%)] bg-[length:14px_1px] lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: PASOS.length * STEP_DELAY + 0.4,
              ease: EASE,
            }}
          />

          {PASOS.map((p, i) => (
            <motion.div
              key={p.num}
              className="relative text-center"
              initial={{ opacity: 0, x: -24, scale: 0.94 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * STEP_DELAY, duration: 0.55, ease: EASE }}
            >
              <div className="group relative mx-auto mb-5 flex h-20 w-20 cursor-default items-center justify-center rounded-full border-[3px] border-pink-soft bg-white font-display text-3xl font-bold text-pink transition-all hover:-rotate-[5deg] hover:bg-gradient-to-br hover:from-pink hover:to-pink-light hover:text-white hover:shadow-md">
                {p.num}
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-pink text-white shadow-md transition-transform group-hover:scale-110">
                  <Icon name={p.icon} className="h-3.5 w-3.5" />
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
