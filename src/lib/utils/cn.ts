import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combinador de classes Tailwind con dedupe.
 * Uso: cn("p-4 bg-pink", isActive && "shadow-md", className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
