import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { weekDays, isSameDay } from "@/lib/utils/week";
import type { ClaseConCurso } from "@/lib/repositories/clases.repo";

interface Props {
  monday: Date;
  clases: ClaseConCurso[];
  today: Date;
}

const HOUR_START = 7;  // 7:00 AM
const HOUR_END = 22;   // 10:00 PM
const SLOT_MIN = 30;   // cada slot es media hora
const TOTAL_SLOTS = ((HOUR_END - HOUR_START) * 60) / SLOT_MIN;
const PX_PER_SLOT = 28; // alto visual de cada media hora

const DAY_NAMES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

interface ClasePosition {
  clase: ClaseConCurso;
  dayIdx: number;
  slotStart: number;
  slotSpan: number;
}

/** Calcula la posición de cada clase en la grilla (día y slots de 30min). */
function positionClases(monday: Date, clases: ClaseConCurso[]): ClasePosition[] {
  const positions: ClasePosition[] = [];
  for (const c of clases) {
    const start = new Date(c.fecha_inicio);
    const dayIdx = Math.floor((start.getTime() - monday.getTime()) / 86_400_000);
    if (dayIdx < 0 || dayIdx > 6) continue;

    const minutesFromStart = (start.getHours() - HOUR_START) * 60 + start.getMinutes();
    const slotStart = Math.floor(minutesFromStart / SLOT_MIN);
    const slotSpan = Math.max(1, Math.ceil(c.duracion_min / SLOT_MIN));

    if (slotStart < 0 || slotStart >= TOTAL_SLOTS) continue;
    positions.push({ clase: c, dayIdx, slotStart, slotSpan });
  }
  return positions;
}

export function CalendarGrid({ monday, clases, today }: Props) {
  const days = weekDays(monday);
  const positions = positionClases(monday, clases);
  const slots = Array.from({ length: TOTAL_SLOTS }, (_, i) => i);

  return (
    <div className="overflow-hidden rounded-3xl border-[1.5px] border-border bg-white">
      <div className="overflow-x-auto">
        <div className="min-w-[820px]">
          {/* Header con días */}
          <div className="grid border-b-[1.5px] border-border" style={{ gridTemplateColumns: "70px repeat(7, 1fr)" }}>
            <div className="border-r border-border bg-canvas px-2 py-3 text-center text-[10px] font-bold uppercase tracking-wider text-muted">
              Hora
            </div>
            {days.map((d, i) => {
              const isToday = isSameDay(d, today);
              return (
                <div
                  key={i}
                  className={cn(
                    "border-r border-border bg-canvas px-2 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-muted last:border-r-0",
                    isToday && "bg-pink-soft text-pink"
                  )}
                >
                  <div>{DAY_NAMES[i]}</div>
                  <div className={cn("mt-1 font-display text-lg text-ink", isToday && "text-pink")}>
                    {d.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cuerpo: filas de horas + capa de eventos absolutos */}
          <div
            className="relative grid"
            style={{
              gridTemplateColumns: "70px repeat(7, 1fr)",
              gridAutoRows: `${PX_PER_SLOT}px`,
            }}
          >
            {slots.map((slot) => {
              const hour = HOUR_START + Math.floor(slot / 2);
              const isHalfHour = slot % 2 !== 0;
              return (
                <div key={`row-${slot}`} className="contents">
                  <div
                    className={cn(
                      "border-r border-b border-border px-2 py-1 text-right text-[10px] text-muted",
                      isHalfHour && "border-b-0"
                    )}
                  >
                    {!isHalfHour && `${String(hour).padStart(2, "0")}:00`}
                  </div>
                  {days.map((_, dayIdx) => {
                    const isToday = isSameDay(days[dayIdx], today);
                    return (
                      <div
                        key={`cell-${slot}-${dayIdx}`}
                        className={cn(
                          "border-r border-b border-border last:border-r-0",
                          isHalfHour && "border-b-0 border-b-border/40",
                          isToday && "bg-pink-bg/30"
                        )}
                      />
                    );
                  })}
                </div>
              );
            })}

            {/* Eventos posicionados absolutamente sobre la grilla */}
            {positions.map(({ clase, dayIdx, slotStart, slotSpan }) => {
              const start = new Date(clase.fecha_inicio);
              const end = new Date(start.getTime() + clase.duracion_min * 60_000);

              return (
                <Link
                  key={clase.id}
                  href={`/cursos/${clase.curso.id}`}
                  className="group absolute mx-1 overflow-hidden rounded-xl p-2 text-white shadow-sm transition-all hover:z-10 hover:scale-[1.02] hover:shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${clase.curso.color}, ${clase.curso.color}cc)`,
                    top: `${slotStart * PX_PER_SLOT}px`,
                    height: `${slotSpan * PX_PER_SLOT - 4}px`,
                    left: `calc(70px + ${dayIdx} * ((100% - 70px) / 7))`,
                    width: `calc((100% - 70px) / 7 - 8px)`,
                  }}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                    {start.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" })}
                    {" – "}
                    {end.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-xs font-bold leading-tight">
                    {clase.curso.nombre}
                  </div>
                  {slotSpan >= 3 && (
                    <div className="mt-0.5 line-clamp-1 text-[10px] opacity-90">
                      {clase.titulo}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
