import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/IconSprite";
import { ROUTES } from "@/lib/constants/routes";

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white p-2">
              <Image src="/recursos/logo.png" alt="Academia SMARTER" width={150} height={56} className="h-12 w-auto" />
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Creando mentes brillantes, hoy y siempre. Academia presencial y virtual para primaria y secundaria.
            </p>
            <ul className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/90 transition-colors hover:bg-pink hover:text-white"
                    aria-label={s.label}
                  >
                    <Icon name={s.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterCol title="Academia">
            <FooterLink href="#como-funciona">Cómo funciona</FooterLink>
            <FooterLink href="#programas">Programas</FooterLink>
            <FooterLink href="#banco">Banco SMARTER</FooterLink>
            <FooterLink href="#materiales">Materiales gratis</FooterLink>
          </FooterCol>

          <FooterCol title="Cuenta">
            <FooterLink href={ROUTES.login}>Portal del Alumno</FooterLink>
            <FooterLink href="#consulta">Consultar inscripción</FooterLink>
            <FooterLink href="#testimonios">Testimonios</FooterLink>
          </FooterCol>

          <FooterCol title="Contacto">
            <li className="flex items-center gap-2 text-sm text-white/70">
              <Icon name="i-phone" className="h-4 w-4 text-pink-light" /> +51 999 888 777
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70">
              <Icon name="i-mail" className="h-4 w-4 text-pink-light" /> hola@academiasmarter.com
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70">
              <Icon name="i-pin" className="h-4 w-4 text-pink-light" /> Lima, Perú
            </li>
          </FooterCol>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © 2026 Academia SMARTER · Todos los derechos reservados
        </div>
      </div>
    </footer>
  );
}

const SOCIAL_LINKS: { href: string; label: string; icon: "i-facebook" | "i-instagram" | "i-tiktok" | "i-youtube" }[] = [
  { href: "https://facebook.com/academiasmarter", label: "Facebook", icon: "i-facebook" },
  { href: "https://instagram.com/academiasmarter", label: "Instagram", icon: "i-instagram" },
  { href: "https://tiktok.com/@academiasmarter", label: "TikTok", icon: "i-tiktok" },
  { href: "https://youtube.com/@academiasmarter", label: "YouTube", icon: "i-youtube" },
];

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 font-display text-base font-semibold text-white">{title}</h4>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const Tag = href.startsWith("#") ? "a" : Link;
  return (
    <li>
      <Tag href={href} className="text-sm text-white/70 transition-colors hover:text-pink-light">
        {children}
      </Tag>
    </li>
  );
}
