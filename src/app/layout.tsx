import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Academia SMARTER",
  description: "Creando mentes brillantes, hoy y siempre.",
  themeColor: "#ff1f8f",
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
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
