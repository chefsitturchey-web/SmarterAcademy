/**
 * Helpers para trabajar con semanas calendario.
 * Semana = lunes a domingo (estándar ISO 8601).
 */

/** Lunes de la semana a la que pertenece `date`, en hora local. */
export function getMonday(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay(); // 0=domingo … 6=sábado
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

/** Parsea un string `YYYY-MM-DD` o devuelve hoy si está vacío/inválido. */
export function parseWeekParam(weekParam: string | undefined): Date {
  if (weekParam && /^\d{4}-\d{2}-\d{2}$/.test(weekParam)) {
    const [y, m, d] = weekParam.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date();
}

/** Formato `YYYY-MM-DD` en hora local (para enlaces). */
export function toISODateLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Devuelve un array con [Lun, Mar, Mié, Jue, Vie, Sáb, Dom] del monday dado. */
export function weekDays(monday: Date): Date[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    return d;
  });
}

/** Suma N días a una fecha (no muta). */
export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/** "26 May – 1 Jun 2026" o "26 – 31 May 2026" si misma mes. */
export function formatWeekRange(monday: Date): string {
  const sunday = addDays(monday, 6);
  const sameMonth = monday.getMonth() === sunday.getMonth();
  const sameYear = monday.getFullYear() === sunday.getFullYear();

  const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString("es-PE", opts);

  if (sameMonth && sameYear) {
    return `${monday.getDate()} – ${sunday.getDate()} ${fmt(sunday, { month: "short", year: "numeric" })}`;
  }
  if (sameYear) {
    return `${fmt(monday, { day: "numeric", month: "short" })} – ${fmt(sunday, { day: "numeric", month: "short", year: "numeric" })}`;
  }
  return `${fmt(monday, { day: "numeric", month: "short", year: "numeric" })} – ${fmt(sunday, { day: "numeric", month: "short", year: "numeric" })}`;
}

/** True si la fecha cae en el mismo día calendario que hoy. */
export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
