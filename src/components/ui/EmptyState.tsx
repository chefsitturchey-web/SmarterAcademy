import { Icon, type IconName } from "@/components/ui/IconSprite";
import { cn } from "@/lib/utils/cn";

/**
 * Estado vacío consistente para listas que no tienen items.
 * Render limpio con icono, título y opcional CTA + descripción.
 */
export function EmptyState({
  icon = "i-folder",
  title,
  description,
  action,
  className,
}: {
  icon?: IconName;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center px-6 py-12 text-center", className)}>
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-soft text-pink">
        <Icon name={icon} className="h-8 w-8" />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      {description && <p className="mt-1 max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
