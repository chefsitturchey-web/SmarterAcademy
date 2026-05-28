"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { Icon } from "@/components/ui/IconSprite";
import { ROUTES } from "@/lib/constants/routes";

const LINKS = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#banco", label: "Banco SMARTER" },
  { href: "#programas", label: "Programas" },
  { href: "#materiales", label: "Materiales" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all",
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/recursos/logo.png" alt="Academia SMARTER" width={150} height={48} priority className="h-12 w-auto" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-pink-soft hover:text-pink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={ROUTES.login}
                className="ml-2 inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-pink-soft px-4 py-2 text-sm font-bold text-pink transition-colors hover:bg-pink hover:text-white"
              >
                <Icon name="i-user" className="h-4 w-4" />
                Portal Alumno
              </Link>
            </li>
            <li>
              <a
                href="#consulta"
                className="rounded-xl bg-gradient-to-br from-pink to-pink-light px-5 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                Consultar inscripción
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-border bg-white lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
          >
            <Icon name="i-menu" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 h-screen w-72 bg-white p-6 transition-transform lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <Image src="/recursos/logo.png" alt="SMARTER" width={120} height={40} className="h-10 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas"
            aria-label="Cerrar menú"
          >
            <Icon name="i-close" />
          </button>
        </div>
        <ul className="flex flex-col gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-semibold text-ink hover:bg-pink-soft hover:text-pink"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <Link
              href={ROUTES.login}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-pink-soft px-4 py-3 text-sm font-bold text-pink"
            >
              <Icon name="i-user" className="h-4 w-4" />
              Portal del Alumno
            </Link>
          </li>
          <li>
            <a
              href="#consulta"
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-gradient-to-br from-pink to-pink-light px-5 py-3 text-center text-sm font-bold text-white shadow-md"
            >
              Consultar inscripción
            </a>
          </li>
        </ul>
      </aside>
    </>
  );
}
