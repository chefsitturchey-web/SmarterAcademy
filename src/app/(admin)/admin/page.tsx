import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Panel CMS · Academia SMARTER" };

/**
 * Dashboard del admin/coordinador. Aquí van los KPIs principales:
 *  - Total de alumnos activos (virtual / presencial)
 *  - Consultas de inscripción pendientes
 *  - Clases programadas vs realizadas esta semana
 *  - Top alumnos por monedas (ranking)
 *
 * El CMS completo se construirá en sub-rutas:
 *   /admin/usuarios   /admin/cursos   /admin/consultas   /admin/contenido
 */
export default function AdminHome() {
  return (
    <div className="max-w-7xl">
      <PageHeader
        title="Panel de administración"
        subtitle="Gestiona alumnos, cursos, contenido y consultas."
      />
      <Card>
        <p className="text-muted">
          Aquí vendrán los KPIs (alumnos activos, consultas pendientes, clases de la semana,
          ranking de monedas). El CMS se desarrolla en las sub-rutas <code>/admin/*</code>.
        </p>
      </Card>
    </div>
  );
}
