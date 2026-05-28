import { IconSprite } from "@/components/ui/IconSprite";

/**
 * Layout del área pública. Solo monta el sprite SVG una vez para que
 * las secciones puedan referenciar iconos via <Icon name="..."/>.
 */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <IconSprite />
      {children}
    </>
  );
}
