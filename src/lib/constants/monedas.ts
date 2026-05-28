import type { MonedaTipo } from "@/types/database";

/**
 * Equivalencias del sistema de Monedas SMARTER.
 *  - Círculo  = 1
 *  - Triángulo = 2 Círculos
 *  - Cuadrado  = 2 Triángulos = 4 Círculos
 *  - Jefe      = 2 Cuadrados  = 8 Círculos
 *
 * El valor base permite calcular un "total equivalente" para
 * mostrar al alumno en la UI o para validar canjes.
 */
export const MONEDA_VALOR: Record<MonedaTipo, number> = {
  circulo: 1,
  triangulo: 2,
  cuadrado: 4,
  jefe: 8,
};

export const MONEDA_LABEL: Record<MonedaTipo, string> = {
  circulo: "Círculo",
  triangulo: "Triángulo",
  cuadrado: "Cuadrado",
  jefe: "Jefe",
};

export const MONEDA_AVATAR: Record<MonedaTipo, string> = {
  circulo: "/recursos/avatares/avatares_circulo.png",
  triangulo: "/recursos/avatares/avatares_triangulo.png",
  cuadrado: "/recursos/avatares/avatares_cuadrado.png",
  jefe: "/recursos/avatares/avatares_boss.png",
};

/**
 * Convierte un balance heterogéneo de monedas a un total
 * expresado en círculos (la moneda base).
 */
export function balanceEnCirculos(
  balance: Record<MonedaTipo, number>
): number {
  return (Object.keys(MONEDA_VALOR) as MonedaTipo[]).reduce(
    (acc, tipo) => acc + (balance[tipo] ?? 0) * MONEDA_VALOR[tipo],
    0
  );
}
