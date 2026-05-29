import { Icon } from "@/components/ui/IconSprite";

/**
 * Botón flotante de WhatsApp con halo pulsante. La animación es CSS
 * pura (ring-pulse en globals.css) para no requerir client component.
 */
export function WhatsAppFloat({
  number = "51999888777",
  message = "Hola Academia SMARTER, quiero más información sobre los programas.",
}: {
  number?: string;
  message?: string;
}) {
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="ring-pulse fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="i-whatsapp" className="h-7 w-7" />
    </a>
  );
}
