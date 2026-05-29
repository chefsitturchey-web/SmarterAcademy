import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-bg via-white to-blue-soft px-6">
      <div className="max-w-md text-center">
        <div className="relative mx-auto h-56 w-56">
          <Image
            src="/recursos/mascota.png"
            alt=""
            fill
            className="object-contain mascot-float"
            priority
          />
        </div>
        <p className="mt-2 inline-block rounded-full bg-pink-soft px-4 py-1 text-xs font-bold uppercase tracking-wider text-pink">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink">
          Esta página se perdió por ahí
        </h1>
        <p className="mt-3 text-muted">
          El enlace que seguiste no existe o lo movimos de lugar. Volvé al inicio.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-pink to-pink-light px-6 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
