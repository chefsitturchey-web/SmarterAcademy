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
  | "i-user"
  | "i-rocket"
  | "i-target"
  | "i-pencil"
  | "i-card"
  | "i-clipboard"
  | "i-geo"
  | "i-atom"
  | "i-play"
  | "i-lock"
  | "i-phone"
  | "i-mail"
  | "i-pin"
  | "i-whatsapp"
  | "i-facebook"
  | "i-instagram"
  | "i-tiktok"
  | "i-youtube";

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
        <symbol id="i-rocket" viewBox="0 0 24 24">
          <path d="M12 2c4 3 6 7 6 11l-4 2-4-2c0-4 2-8 2-11z" fill="currentColor" />
          <circle cx="12" cy="9" r="1.5" fill="white" />
          <path d="M9 17c-1 1-2 3-2 5 2 0 4-1 5-2M15 17c1 1 2 3 2 5-2 0-4-1-5-2" fill="currentColor" />
        </symbol>
        <symbol id="i-target" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </symbol>
        <symbol id="i-pencil" viewBox="0 0 24 24">
          <path d="M3 21l3.5-1 11-11-2.5-2.5-11 11L3 21z" fill="currentColor" />
          <path d="M15 5l2.5-2.5a1 1 0 011.4 0L21 4.6a1 1 0 010 1.4L18.5 8.5 15 5z" fill="currentColor" opacity="0.7" />
        </symbol>
        <symbol id="i-card" viewBox="0 0 24 24">
          <rect x="2" y="6" width="20" height="13" rx="2" fill="currentColor" />
          <rect x="2" y="9" width="20" height="3" fill="white" opacity="0.4" />
          <rect x="5" y="15" width="6" height="1.5" rx="0.75" fill="white" opacity="0.7" />
        </symbol>
        <symbol id="i-clipboard" viewBox="0 0 24 24">
          <rect x="6" y="4" width="12" height="17" rx="2" fill="currentColor" />
          <rect x="9" y="2" width="6" height="3" rx="1" fill="currentColor" />
          <path d="M9 10h6M9 13h6M9 16h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-geo" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="currentColor" />
          <path d="M12 5l4 14h-2l-1-4h-2l-1 4H8l4-14z" fill="white" />
        </symbol>
        <symbol id="i-atom" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path d="M10 8l6 4-6 4V8z" fill="white" />
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" />
          <path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
        </symbol>
        <symbol id="i-phone" viewBox="0 0 24 24">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" fill="currentColor" />
        </symbol>
        <symbol id="i-mail" viewBox="0 0 24 24">
          <rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" />
          <path d="M2 6l10 7 10-7" fill="none" stroke="white" strokeWidth="1.5" />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" fill="currentColor" />
          <circle cx="12" cy="9" r="2.5" fill="white" />
        </symbol>
        <symbol id="i-whatsapp" viewBox="0 0 24 24">
          <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5s-.6-1.6-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.8 3.5.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4z" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12c0 1.7.5 3.4 1.3 4.9L2 22l5.3-1.3c1.5.8 3.1 1.3 4.7 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.2.8.8-3.1-.2-.3C3.9 14.7 3.5 13.4 3.5 12 3.5 7.3 7.3 3.5 12 3.5S20.5 7.3 20.5 12 16.7 20 12 20z" fill="currentColor" />
        </symbol>
        <symbol id="i-facebook" viewBox="0 0 24 24">
          <path d="M22 12a10 10 0 10-11.6 9.9v-7H8v-2.9h2.4V9.4c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 2.9h-2.2v7A10 10 0 0022 12z" fill="currentColor" />
        </symbol>
        <symbol id="i-instagram" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </symbol>
        <symbol id="i-tiktok" viewBox="0 0 24 24">
          <path d="M19.5 8.5a6 6 0 01-3.5-1.1v7.6a5 5 0 11-5-5v3a2 2 0 102 2V2h3a4.5 4.5 0 003.5 3.5v3z" fill="currentColor" />
        </symbol>
        <symbol id="i-youtube" viewBox="0 0 24 24">
          <path d="M22 12a10 10 0 00-.2-2 2.5 2.5 0 00-1.8-1.8C18.4 8 12 8 12 8s-6.4 0-8 .2A2.5 2.5 0 002.2 10 26 26 0 002 12c0 .7.1 1.3.2 2A2.5 2.5 0 004 15.8c1.6.2 8 .2 8 .2s6.4 0 8-.2a2.5 2.5 0 001.8-1.8c.1-.7.2-1.3.2-2z" fill="currentColor" />
          <path d="M10 15V9l5 3-5 3z" fill="white" />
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
