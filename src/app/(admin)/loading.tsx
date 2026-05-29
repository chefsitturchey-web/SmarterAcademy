import { Skeleton } from "@/components/ui/Skeleton";

export default function AdminLoading() {
  return (
    <div className="max-w-7xl">
      <div className="mb-7">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="mt-2 h-4 w-80" />
      </div>
      <Skeleton className="mb-5 h-11 w-44 rounded-xl" />
      <div className="space-y-2 rounded-3xl border-[1.5px] border-border bg-white p-6">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-14 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
