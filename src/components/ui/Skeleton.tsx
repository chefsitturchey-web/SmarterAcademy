import { cn } from "@/lib/utils/cn";

/**
 * Bloque animado que simula contenido cargando.
 * Uso:
 *   <Skeleton className="h-6 w-40" />
 *   <Skeleton className="h-4 w-full" />
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-gradient-to-r from-canvas via-border to-canvas bg-[length:400%_100%]",
        className
      )}
      style={{ animation: "skeleton 1.6s ease-in-out infinite" }}
    />
  );
}
