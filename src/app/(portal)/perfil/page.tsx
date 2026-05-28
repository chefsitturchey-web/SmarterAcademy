import { requireCurrentUser } from "@/lib/auth/getCurrentUser";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Mi perfil · Portal SMARTER" };

export default async function PerfilPage() {
  const user = await requireCurrentUser();

  return (
    <div className="max-w-4xl">
      <PageHeader title="Mi perfil" subtitle="Tu información personal y preferencias." />

      <Card>
        <h3 className="mb-4 font-display text-lg font-semibold">Datos personales</h3>
        <dl className="grid gap-4 sm:grid-cols-2">
          <Field label="Nombres" value={user.nombres} />
          <Field label="Apellidos" value={user.apellidos} />
          <Field label="Correo institucional" value={user.email} />
          <Field label="DNI" value={user.dni ?? "—"} />
          <Field label="Grado" value={user.grado ?? "—"} />
          <Field label="Teléfono" value={user.telefono ?? "—"} />
          <Field label="Colegio" value={user.colegio ?? "—"} />
          <Field
            label="Modalidad"
            value={user.role === "alumno_virtual" ? "Virtual" : "Presencial"}
          />
        </dl>
        <p className="mt-6 text-xs text-muted">
          Para editar tus datos contacta a tu coordinador. (Pendiente: server action de update.)
        </p>
      </Card>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}
