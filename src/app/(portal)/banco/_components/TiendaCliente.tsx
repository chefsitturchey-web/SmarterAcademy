"use client";

import Image from "next/image";
import { useState, useTransition, useMemo } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { MONEDA_AVATAR, MONEDA_LABEL, MONEDA_VALOR } from "@/lib/constants/monedas";
import { Icon } from "@/components/ui/IconSprite";
import { EmptyState } from "@/components/ui/EmptyState";
import type { CanjeItem, MonedaTipo } from "@/types/database";
import { canjearItemAction } from "../actions";

interface Props {
  items: CanjeItem[];
  categorias: string[];
  balanceCirculos: number;
}

const CAT_LABEL: Record<string, string> = {
  skins: "Skins",
  stickers: "Stickers",
  premios: "Premios reales",
};

function precioEnCirculos(item: CanjeItem) {
  return MONEDA_VALOR[item.precio_tipo] * item.precio_cantidad;
}

export function TiendaCliente({ items, categorias, balanceCirculos }: Props) {
  const [cat, setCat] = useState<string>("todos");
  const [pending, startTransition] = useTransition();
  const [canjeandoId, setCanjeandoId] = useState<string | null>(null);

  const itemsFiltrados = useMemo(
    () => (cat === "todos" ? items : items.filter((i) => i.categoria === cat)),
    [items, cat]
  );

  function handleCanjear(item: CanjeItem) {
    setCanjeandoId(item.id);
    const fd = new FormData();
    fd.set("item_id", item.id);
    startTransition(async () => {
      const r = await canjearItemAction({}, fd);
      setCanjeandoId(null);
      if (r.ok) {
        toast.success(`¡Canjeo exitoso!`, {
          description: `${r.itemNombre} se acreditó a tu cuenta. Tu coordinador te contactará para coordinar la entrega.`,
        });
      } else if (r.error) {
        toast.error(r.error);
      }
    });
  }

  return (
    <div>
      {/* Tabs */}
      <div className="mb-6 inline-flex flex-wrap gap-1 rounded-2xl bg-canvas p-1">
        <CatTab label="Todos" active={cat === "todos"} onClick={() => setCat("todos")} />
        {categorias.map((c) => (
          <CatTab
            key={c}
            label={CAT_LABEL[c] ?? c}
            active={cat === c}
            onClick={() => setCat(c)}
          />
        ))}
      </div>

      {/* Grid */}
      {itemsFiltrados.length === 0 ? (
        <EmptyState
          icon="i-trophy"
          title="No hay items en esta categoría"
          description="Pídele a tu coordinador que agregue nuevos premios al banco."
        />
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {itemsFiltrados.map((item, i) => {
              const costoEnCirculos = precioEnCirculos(item);
              const alcanza = balanceCirculos >= costoEnCirculos;
              const isCanjeando = canjeandoId === item.id;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className={cn(
                    "relative flex flex-col overflow-hidden rounded-3xl border-[1.5px] bg-white p-5 transition-shadow",
                    alcanza ? "border-border hover:shadow-md" : "border-border opacity-70"
                  )}
                >
                  <CategoryTag categoria={item.categoria} />

                  <ItemThumb item={item} />

                  <div className="mt-4 flex-1">
                    <h3 className="font-display text-base font-bold text-ink">{item.nombre}</h3>
                    {item.descripcion && (
                      <p className="mt-1 text-xs text-muted">{item.descripcion}</p>
                    )}
                  </div>

                  <div className="mt-4">
                    <PrecioBadge tipo={item.precio_tipo} cantidad={item.precio_cantidad} />
                  </div>

                  <button
                    type="button"
                    disabled={!alcanza || pending}
                    onClick={() => handleCanjear(item)}
                    className={cn(
                      "mt-3 w-full rounded-xl px-4 py-2.5 text-sm font-bold transition-all",
                      alcanza
                        ? "bg-gradient-to-br from-pink to-pink-light text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60"
                        : "cursor-not-allowed bg-canvas text-muted"
                    )}
                  >
                    {isCanjeando ? "Procesando…" : alcanza ? "Canjear" : "Te faltan monedas"}
                  </button>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

function CatTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-semibold transition-all",
        active
          ? "bg-white text-pink shadow-sm"
          : "text-muted hover:text-ink"
      )}
    >
      {label}
    </button>
  );
}

function CategoryTag({ categoria }: { categoria: string }) {
  const cls = {
    skins: "bg-pink text-white",
    stickers: "bg-purple text-white",
    premios: "bg-blue text-white",
  }[categoria];
  if (!cls) return null;
  return (
    <span
      className={cn(
        "absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        cls
      )}
    >
      {CAT_LABEL[categoria] ?? categoria}
    </span>
  );
}

function ItemThumb({ item }: { item: CanjeItem }) {
  return (
    <div className="flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-bg to-blue-soft">
      {item.imagen_url ? (
        <Image
          src={item.imagen_url}
          alt={item.nombre}
          width={88}
          height={88}
          className="h-22 max-h-[88px] w-auto object-contain"
          unoptimized
        />
      ) : (
        <Icon name="i-star" className="h-12 w-12 text-pink/60" />
      )}
    </div>
  );
}

function PrecioBadge({ tipo, cantidad }: { tipo: MonedaTipo; cantidad: number }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-pink-soft px-3 py-1.5 text-pink">
      <Image
        src={MONEDA_AVATAR[tipo]}
        alt={MONEDA_LABEL[tipo]}
        width={20}
        height={20}
        className="h-5 w-5"
      />
      <span className="text-sm font-bold">
        {cantidad} {MONEDA_LABEL[tipo]}
        {cantidad > 1 ? "s" : ""}
      </span>
    </div>
  );
}
