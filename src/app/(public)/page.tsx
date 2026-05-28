import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/lib/constants/routes";

/**
 * Landing pública. La versión completa (réplica del prototipo HTML)
 * la implementaremos cuando esté lista la base. Por ahora muestra
 * el enlace al login para validar el flujo end-to-end.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-bg via-white to-blue-soft">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Image src="/recursos/logo.png" alt="SMARTER" width={160} height={60} priority className="h-12 w-auto" />
        <Link
          href={ROUTES.login}
          className="rounded-xl bg-gradient-to-br from-pink to-pink-light px-5 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
        >
          Portal Alumno
        </Link>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-2">
        <div>
          <p className="mb-3 inline-block rounded-full bg-pink-soft px-4 py-1 text-xs font-bold uppercase tracking-wider text-pink">
            Inscripciones abiertas
          </p>
          <h1 className="font-display text-5xl font-bold leading-tight text-ink md:text-6xl">
            Creando mentes <span className="bg-gradient-to-br from-pink to-blue bg-clip-text text-transparent">brillantes</span>,
            hoy y siempre.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Clases virtuales y presenciales con seguimiento personalizado, materiales digitales y el Banco SMARTER de recompensas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#consulta"
              className="rounded-xl bg-gradient-to-br from-pink to-pink-light px-6 py-3.5 text-sm font-bold text-white shadow-md"
            >
              Consulta tu inscripción
            </Link>
            <Link
              href={ROUTES.login}
              className="rounded-xl border-[1.5px] border-border bg-white px-6 py-3.5 text-sm font-bold text-ink"
            >
              Ya soy alumno
            </Link>
          </div>
        </div>

        <div className="relative h-[420px]">
          <Image
            src="/recursos/mascota.png"
            alt="Mascota SMARTER"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "contain" }}
          />
        </div>
      </section>

      <footer className="border-t border-border bg-ink py-8 text-center text-sm text-white/70">
        © 2026 Academia SMARTER · Creando mentes brillantes
      </footer>
    </div>
  );
}
