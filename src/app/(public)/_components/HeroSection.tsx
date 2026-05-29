"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Icon } from "@/components/ui/IconSprite";
import { ROUTES } from "@/lib/constants/routes";

/**
 * Hero del landing público. Tres capas de animación:
 *
 * 1. CSS infinito (idle): mascot-float, float-deco con delays, pulse-dot.
 * 2. Framer-motion entrance: stagger fade-in del título, párrafo y CTAs
 *    cuando la sección monta.
 * 3. Stats counters: animados desde 0 hasta su valor final.
 *
 * Todo respeta prefers-reduced-motion (definido en globals.css).
 */

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-bg via-white to-blue-soft pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Decoraciones flotantes (CSS infinito con delays distintos) */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <Icon
          name="i-pencil"
          className="float-deco absolute left-[4%] top-[12%] h-12 w-12 text-blue"
        />
        <Icon
          name="i-rocket"
          className="float-deco delay-1 absolute right-[6%] top-[22%] h-11 w-11 text-pink"
        />
        <Icon
          name="i-flame"
          className="float-deco delay-2 absolute left-[8%] bottom-[20%] h-10 w-10 text-purple"
        />
        <Icon
          name="i-star"
          className="float-deco delay-3 absolute right-[8%] bottom-[26%] h-9 w-9 text-pink"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-soft bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-pink shadow-sm">
              <span className="pulse-dot relative h-2 w-2 rounded-full bg-pink" />
              Inscripciones abiertas
            </div>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink md:text-[64px]"
          >
            Creando mentes{" "}
            <span className="bg-gradient-to-br from-pink to-blue bg-clip-text text-transparent">
              brillantes
            </span>
            , hoy y siempre.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-md text-lg text-muted">
            Clases virtuales y presenciales con seguimiento personalizado, materiales digitales y el Banco SMARTER de recompensas para premiar el avance del alumno.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#consulta"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-pink to-pink-light px-6 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              Consulta tu inscripción
              <Icon name="i-arrow" className="h-4 w-4" />
            </a>
            <Link
              href={ROUTES.login}
              className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-pink hover:text-pink"
            >
              <Icon name="i-user" className="h-4 w-4" />
              Ya soy alumno
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-7"
          >
            <Stat num={500} suffix="+" label="Alumnos felices" />
            <Stat num={12} label="Programas" />
            <Stat num={98} suffix="%" label="Satisfacción PPFF" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative h-[440px] md:h-[520px]"
        >
          <Image
            src="/recursos/mascota.png"
            alt="Mascota SMARTER"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "contain" }}
            className="mascot-float drop-shadow-[0_25px_50px_rgba(255,31,143,0.25)]"
          />

          {/* Floating card: Mi progreso · barra que se anima 0 → 78% */}
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -5 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="absolute left-0 top-2 hidden w-56 rounded-3xl bg-gradient-to-br from-pink to-blue p-5 text-white shadow-lg md:block"
          >
            <div className="text-xs font-bold uppercase tracking-wider opacity-90">Mi progreso</div>
            <div className="mt-1 text-sm font-semibold">Matemática · 5° Sec</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
              <div
                className="fill-bar h-full rounded-full bg-white"
                style={{ "--pct": "78%" } as React.CSSProperties}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] opacity-90">
              <span>Avance</span>
              <span>78%</span>
            </div>
          </motion.div>

          {/* Floating card: Próxima clase */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 0.6, delay: 0.75, ease: [0.16, 1, 0.3, 1] as const }}
            className="absolute right-[-8px] top-20 hidden w-52 rounded-2xl bg-white p-4 shadow-lg md:block"
          >
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-md bg-blue-soft px-2 py-0.5 text-[10px] font-bold uppercase text-blue">
              <Icon name="i-clock" className="h-3 w-3" />
              Próxima clase
            </div>
            <div className="text-sm font-semibold text-ink">Álgebra · Ecuaciones</div>
            <div className="text-xs text-muted">Hoy 6:00 PM</div>
          </motion.div>

          {/* Floating card: Autoevaluación */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
            className="absolute bottom-2 left-[-8px] hidden w-52 rounded-2xl bg-white p-4 shadow-lg md:block"
          >
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-md bg-yellow/30 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-700">
              <Icon name="i-star" className="h-3 w-3" />
              Autoevaluación
            </div>
            <div className="font-display text-3xl font-bold text-pink">
              <CountUp value={95} suffix="%" />
            </div>
            <div className="text-xs text-muted">Comprensión lectora</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  num,
  suffix,
  label,
}: {
  num: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div>
      <div className="font-display text-2xl font-bold leading-none text-ink md:text-3xl">
        <span className="bg-gradient-to-br from-pink to-blue bg-clip-text text-transparent">
          <CountUp value={num} suffix={suffix} />
        </span>
      </div>
      <div className="mt-1 text-xs font-medium text-muted">{label}</div>
    </div>
  );
}

/**
 * Contador real que sube de 0 hasta `value` en 1.4s.
 * Usa useMotionValue + useTransform → Framer renderiza el cambio sin
 * provocar re-renders de React (perf-friendly).
 */
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1] as const,
    });
    return controls.stop;
  }, [count, value]);

  return (
    <span className="inline-flex items-baseline">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
