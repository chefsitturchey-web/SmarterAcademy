/**
 * Sprite SVG global. Se renderiza una vez en el layout y los iconos
 * se referencian con <Icon name="i-home" />.
 *
 * Para añadir un nuevo icono:
 *   1. Pegar el <symbol id="i-..."> en el array de símbolos.
 *   2. Agregar el nombre al tipo IconName.
 */
import type { SVGProps } from "react";
import { cn } from "@/lib/utils/cn";

export type IconName =
  | "i-home"
  | "i-book"
  | "i-calendar"
  | "i-folder"
  | "i-chart"
  | "i-trophy"
  | "i-gear"
  | "i-logout"
  | "i-bell"
  | "i-search"
  | "i-menu"
  | "i-close"
  | "i-video"
  | "i-clock"
  | "i-doc"
  | "i-download"
  | "i-arrow"
  | "i-check"
  | "i-star"
  | "i-spark"
  | "i-flame"
  | "i-chat"
  | "i-user";

export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="i-home" viewBox="0 0 24 24">
          <path d="M3 12L12 3l9 9v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2v-9z" fill="currentColor" />
        </symbol>
        <symbol id="i-book" viewBox="0 0 24 24">
          <path d="M4 4h7v16H6a2 2 0 01-2-2V4z" fill="currentColor" />
          <path d="M20 4h-7v16h5a2 2 0 002-2V4z" fill="currentColor" opacity="0.7" />
        </symbol>
        <symbol id="i-calendar" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="16" rx="2" fill="currentColor" />
          <rect x="3" y="5" width="18" height="5" fill="currentColor" opacity="0.6" />
          <rect x="7" y="2" width="2" height="6" rx="1" fill="currentColor" />
          <rect x="15" y="2" width="2" height="6" rx="1" fill="currentColor" />
        </symbol>
        <symbol id="i-folder" viewBox="0 0 24 24">
          <path d="M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V6z" fill="currentColor" />
        </symbol>
        <symbol id="i-chart" viewBox="0 0 24 24">
          <rect x="3" y="13" width="4" height="8" rx="1" fill="currentColor" />
          <rect x="10" y="8" width="4" height="13" rx="1" fill="currentColor" />
          <rect x="17" y="3" width="4" height="18" rx="1" fill="currentColor" />
        </symbol>
        <symbol id="i-trophy" viewBox="0 0 24 24">
          <path d="M7 4h10v6a5 5 0 01-10 0V4z" fill="currentColor" />
          <rect x="9" y="14" width="6" height="2" fill="currentColor" />
          <rect x="7" y="18" width="10" height="3" rx="1" fill="currentColor" />
        </symbol>
        <symbol id="i-gear" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" fill="white" stroke="currentColor" strokeWidth="2" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-2.82 1.18V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-2.82-1.18l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 003 14.4 1.65 1.65 0 001.51 13H3a2 2 0 110-4h-.09A1.65 1.65 0 014.6 9 1.65 1.65 0 014.27 7.18l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6 1.65 1.65 0 0010 3.09V3a2 2 0 114 0v.09A1.65 1.65 0 0015 4.6a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" fill="none" stroke="currentColor" strokeWidth="2" />
        </symbol>
        <symbol id="i-logout" viewBox="0 0 24 24">
          <path d="M9 4H5a2 2 0 00-2 2v12a2 2 0 002 2h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 17l5-5-5-5M21 12H9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-bell" viewBox="0 0 24 24">
          <path d="M12 2a6 6 0 00-6 6v4l-2 4h16l-2-4V8a6 6 0 00-6-6z" fill="currentColor" />
          <path d="M10 20a2 2 0 004 0" fill="currentColor" />
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-video" viewBox="0 0 24 24">
          <rect x="2" y="6" width="14" height="12" rx="2" fill="currentColor" />
          <path d="M16 10l6-3v10l-6-3z" fill="currentColor" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="currentColor" />
          <path d="M12 7v5l3 2" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        </symbol>
        <symbol id="i-doc" viewBox="0 0 24 24">
          <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6z" fill="currentColor" />
        </symbol>
        <symbol id="i-download" viewBox="0 0 24 24">
          <path d="M12 3v12m0 0l-5-5m5 5l5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="M5 12l5 5L20 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path d="M12 2l3 7 7 .6-5.5 4.7L18 22l-6-4-6 4 1.5-7.7L2 9.6 9 9z" fill="currentColor" />
        </symbol>
        <symbol id="i-spark" viewBox="0 0 24 24">
          <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill="currentColor" />
        </symbol>
        <symbol id="i-flame" viewBox="0 0 24 24">
          <path d="M12 2s-1 4-4 6.5C5.5 10.5 4 13 4 15.5 4 19.5 7.5 22 12 22s8-2.5 8-6.5c0-2.5-1.5-5-4-7-3-2.5-4-6.5-4-6.5z" fill="currentColor" />
        </symbol>
        <symbol id="i-chat" viewBox="0 0 24 24">
          <path d="M21 12a8 8 0 01-12 7l-5 1 1.5-4.5A8 8 0 1121 12z" fill="currentColor" />
        </symbol>
        <symbol id="i-user" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" fill="currentColor" />
          <path d="M4 22a8 8 0 0116 0" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Icon({
  name,
  className,
  ...rest
}: { name: IconName } & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg className={cn("inline-block h-5 w-5", className)} {...rest}>
      <use href={`#${name}`} />
    </svg>
  );
}
