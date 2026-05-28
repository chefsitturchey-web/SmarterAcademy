import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Mensajes · Portal SMARTER" };

/**
 * TODO: implementar UI de chat (ver prototipo mensajes.html).
 * Estructura sugerida:
 *   - 2 columnas: lista de conversaciones + panel activo
 *   - Componente client-side que escucha cambios realtime de Supabase
 *     en la tabla `mensajes` filtrando por sender/receiver = userId.
 *   - Action `sendMessage` en server actions.
 */
export default function MensajesPage() {
  return (
    <div className="max-w-7xl">
      <PageHeader title="Mensajes" subtitle="Comunícate con tus docentes y coordinador." />
      <Card>
        <p className="text-muted">
          Chat en construcción. Usar Supabase Realtime para escuchar nuevos mensajes y
          renderizar burbujas. Ver <code>prototype/mensajes.html</code> para el diseño.
        </p>
      </Card>
    </div>
  );
}
