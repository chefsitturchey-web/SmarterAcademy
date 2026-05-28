import { Icon } from "@/components/ui/IconSprite";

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
      className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <Icon name="i-whatsapp" className="relative h-7 w-7" />
    </a>
  );
}
