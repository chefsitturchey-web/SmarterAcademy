import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Iniciar sesión · Academia SMARTER" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      {/* Branding */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-pink via-purple to-blue p-10 text-white">
        {/* Glow ambient atrás del mascot */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18), transparent 55%)",
          }}
        />

        <Link href="/" className="relative inline-block">
          <div className="inline-block rounded-2xl bg-white p-2">
            <Image src="/recursos/logo.png" alt="SMARTER" width={120} height={48} className="h-12 w-auto" />
          </div>
        </Link>

        <div className="relative my-6 hidden md:block">
          <Image
            src="/recursos/mascota.png"
            alt="Mascota SMARTER"
            width={420}
            height={420}
            className="mascot-float mx-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
            priority
          />
        </div>

        <div className="relative">
          <h1 className="font-display text-3xl font-bold leading-tight md:text-4xl">
            Bienvenido al Portal SMARTER
          </h1>
          <p className="mt-3 max-w-md text-white/90">
            Accede con tu correo institucional para ver tus clases, materiales, Banco SMARTER y mucho más. Si aún no tienes
            tu correo, tu coordinador te lo entregará al matricularte.
          </p>
        </div>
      </aside>

      {/* Form */}
      <main className="flex items-center justify-center bg-white p-6 md:p-12">
        <SearchParamsWrapper searchParams={searchParams} />
      </main>
    </div>
  );
}

/** Pequeño wrapper para resolver el promise de searchParams en Next 15. */
async function SearchParamsWrapper({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  return <LoginForm next={params.next} />;
}
