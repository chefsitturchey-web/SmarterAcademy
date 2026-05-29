import Link from "next/link";
import { getRepos } from "@/lib/repositories";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon, type IconName } from "@/components/ui/IconSprite";

export const metadata = { title: "Contenido público · CMS SMARTER" };

interface SectionTile {
  href: string;
  title: string;
  description: string;
  icon: IconName;
  accent: string;
  count: number;
  countLabel: string;
}

export default async function ContenidoHubPage() {
  const repos = await getRepos();

  // Cuenta paralela de cada tipo de contenido
  const [progs, mats, tests] = await Promise.all([
    repos.programas.listAll(),
    repos.materialesPublicos.listAll(),
    repos.testimonios.listAll(),
  ]);

  const tiles: SectionTile[] = [
    {
      href: "/admin/contenido/programas",
      title: "Programas",
      description:
        "Programas académicos que aparecen en la sección Nuestros programas del landing.",
      icon: "i-spark",
      accent: "from-pink to-pink-light",
      count: progs.filter((p) => p.activo).length,
      countLabel: `de ${progs.length} totales activos`,
    },
    {
      href: "/admin/contenido/materiales",
      title: "Materiales gratis",
      description:
        "PDFs y guías que ofrece la academia como descarga libre en el landing.",
      icon: "i-download",
      accent: "from-blue to-indigo-500",
      count: mats.filter((m) => m.activo).length,
      countLabel: `de ${mats.length} totales activos`,
    },
    {
      href: "/admin/contenido/testimonios",
      title: "Testimonios",
      description:
        "Reseñas de padres y alumnos que se muestran en la sección de testimonios.",
      icon: "i-star",
      accent: "from-purple to-pink",
      count: tests.filter((t) => t.activo).length,
      countLabel: `de ${tests.length} totales activos`,
    },
  ];

  return (
    <div className="max-w-6xl">
      <PageHeader
        title="Contenido público"
        subtitle="Gestiona lo que aparece en la página principal de la academia."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group rounded-3xl border-[1.5px] border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-pink-soft hover:shadow-md"
          >
            <div
              className={
                "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform group-hover:scale-110 " +
                t.accent
              }
            >
              <Icon name={t.icon} className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">{t.title}</h3>
            <p className="mt-2 text-sm text-muted">{t.description}</p>
            <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
              <span className="font-display text-2xl font-bold text-pink">{t.count}</span>
              <span className="text-xs text-muted">{t.countLabel}</span>
            </div>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-pink transition-all group-hover:translate-x-1">
              Administrar <Icon name="i-arrow" className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>

      <Card className="mt-6">
        <h3 className="mb-2 font-display text-base font-semibold">¿Cómo funciona el CMS?</h3>
        <p className="text-sm text-muted">
          Cada sección permite crear, activar/desactivar y eliminar elementos. Lo que está
          marcado como <strong>activo</strong> se muestra automáticamente en el landing
          público en menos de un minuto (Supabase + Next.js revalidan al instante). Si
          desactivas un elemento, deja de mostrarse sin perderlo de la base de datos.
        </p>
      </Card>
    </div>
  );
}
