import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Loading state genérico para cualquier ruta del (portal).
 * Se muestra mientras el server component carga datos.
 */
export default function PortalLoading() {
  return (
    <div className="max-w-7xl">
      <div className="mb-7">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="mt-2 h-4 w-80" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-3xl border-[1.5px] border-border bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <Skeleton className="h-8 w-16" />
            <Skeleton className="mt-1 h-3 w-32" />
          </div>
        ))}
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border-[1.5px] border-border bg-white p-6">
          <Skeleton className="mb-4 h-6 w-32" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="mb-3 flex items-center gap-3">
              <Skeleton className="h-12 w-12 rounded-2xl" />
              <div className="flex-1">
                <Skeleton className="mb-2 h-4 w-48" />
                <Skeleton className="h-2 w-full" />
              </div>
              <Skeleton className="h-9 w-9 rounded-xl" />
            </div>
          ))}
        </div>
        <div className="space-y-5">
          <Skeleton className="h-64 rounded-3xl" />
          <Skeleton className="h-48 rounded-3xl" />
        </div>
      </div>
    </div>
  );
}
