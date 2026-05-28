import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/lib/constants/routes";
import { ConsultaForm } from "./_components/ConsultaForm";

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

      {/* Hero */}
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
              className="rounded-xl bg-gradient-to-br from-pink to-pink-light px-6 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              Consulta tu inscripción
            </Link>
            <Link
              href={ROUTES.login}
              className="rounded-xl border-[1.5px] border-border bg-white px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-pink hover:text-pink"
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

      {/* Formulario de consulta */}
      <section id="consulta" className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-8 text-center">
            <p className="mb-3 inline-block rounded-full bg-pink-soft px-4 py-1 text-xs font-bold uppercase tracking-wider text-pink">
              Consulta tu inscripción
            </p>
            <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">
              Déjanos tus datos y te contactamos
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Un coordinador SMARTER te llama por WhatsApp en menos de 1 hora para resolver tus dudas y guiarte en el proceso.
            </p>
          </div>
          <div className="rounded-3xl border-[1.5px] border-border bg-canvas p-6 md:p-8">
            <ConsultaForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-ink py-8 text-center text-sm text-white/70">
        © 2026 Academia SMARTER · Creando mentes brillantes
      </footer>
    </div>
  );
}
