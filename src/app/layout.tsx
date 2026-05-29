import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/Toaster";

export const metadata: Metadata = {
  title: {
    default: "Academia SMARTER",
    template: "%s · Academia SMARTER",
  },
  description: "Creando mentes brillantes, hoy y siempre.",
};

export const viewport: Viewport = {
  themeColor: "#ff1f8f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      {/*
        suppressHydrationWarning: las extensiones de navegador (BitDefender,
        Grammarly, Bitwarden, etc.) inyectan atributos en <body> antes de que
        React hidrate, generando un mismatch SSR/CSR. La supresión solo aplica
        al elemento <body> en sí, no a sus hijos.
      */}
      <body suppressHydrationWarning>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
