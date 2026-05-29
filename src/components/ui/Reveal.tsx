"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wrapper que hace fade-in suave del contenido cuando entra al viewport.
 *
 * Ventajas frente a hacerlo manual en cada sección:
 *  - Triger una sola vez (no se re-anima al volver a scrollear).
 *  - Stagger automático si los hijos también son <Reveal> con `index`.
 *  - Respeta prefers-reduced-motion via la regla global de globals.css.
 *
 * Uso:
 *   <Reveal>
 *     <h2>Título</h2>
 *     <p>Texto…</p>
 *   </Reveal>
 *
 * Stagger de hijos individuales:
 *   <Reveal>
 *     <Reveal index={0}><Card/></Reveal>
 *     <Reveal index={1}><Card/></Reveal>
 *   </Reveal>
 */
export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Distancia en píxeles que viaja al subir. Default 18. */
  y?: number;
  /** Retardo manual en segundos. Default 0. */
  delay?: number;
  /** Si la sección tiene un grid de N items, pasa el índice para stagger. */
  index?: number;
  /** Por defecto la animación ocurre una sola vez. */
  once?: boolean;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  index = 0,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
      transition={{ delay: delay + index * 0.07 }}
    >
      {children}
    </motion.div>
  );
}
