"use client";

import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";

interface StatProps {
  icon: IconName;
  num: string | number;
  label: string;
  delta?: string;
  variant: "pink" | "blue" | "purple" | "green";
  index: number;
}

const variantClass: Record<StatProps["variant"], string> = {
  pink: "bg-pink-soft text-pink",
  blue: "bg-blue-soft text-blue",
  purple: "bg-purple-soft text-purple",
  green: "bg-green-soft text-green",
};

function Stat({ icon, num, label, delta, variant, index }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="rounded-3xl border-[1.5px] border-border bg-white p-5 transition-shadow hover:shadow-md"
    >
      <div className="mb-3 flex items-center justify-between">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            variantClass[variant]
          )}
        >
          <Icon name={icon} />
        </div>
        {delta && (
          <span className="rounded-full bg-green-soft px-2 py-0.5 text-[11px] font-semibold text-green">
            {delta}
          </span>
        )}
      </div>
      <div className="font-display text-3xl font-bold leading-none text-ink">{num}</div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </motion.div>
  );
}

export function StatCards({
  cursosActivos,
  clasesSemana,
  promedio,
  monedas,
}: {
  cursosActivos: number;
  clasesSemana: number;
  promedio: number | null;
  monedas: number;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat icon="i-book" num={cursosActivos} label="Cursos activos" variant="pink" index={0} />
      <Stat icon="i-calendar" num={clasesSemana} label="Clases esta semana" variant="blue" index={1} />
      <Stat
        icon="i-chart"
        num={promedio !== null ? `${promedio}%` : "—"}
        label="Mi autoevaluación"
        variant="purple"
        index={2}
      />
      <Stat icon="i-trophy" num={monedas} label="Monedas SMARTER" variant="green" index={3} />
    </div>
  );
}
