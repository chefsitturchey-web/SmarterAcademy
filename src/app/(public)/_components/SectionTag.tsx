import { Icon, type IconName } from "@/components/ui/IconSprite";

export function SectionTag({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-soft bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-pink shadow-sm">
      <Icon name={icon} className="h-3 w-3" />
      {children}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
      {children}
    </h2>
  );
}

export function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return <p className="mx-auto mt-3 max-w-2xl text-muted">{children}</p>;
}

export function SectionHead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={"mx-auto mb-12 max-w-3xl text-center " + (className ?? "")}>{children}</div>;
}
