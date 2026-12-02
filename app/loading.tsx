import { Skeleton } from "@/components/shared/Skeleton";

export default function Loading() {
  return (
    <main aria-label="Loading portfolio" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex items-center justify-between">
        <Skeleton className="size-11 rounded-2xl" />
        <Skeleton className="h-10 w-36 rounded-full" />
      </div>
      <div className="grid min-h-[70vh] items-center gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-5">
          <Skeleton className="h-9 w-48 rounded-full" />
          <Skeleton className="h-16 w-full max-w-xl" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-24 w-full max-w-xl" />
          <div className="flex gap-3">
            <Skeleton className="h-12 w-36 rounded-full" />
            <Skeleton className="h-12 w-36 rounded-full" />
          </div>
        </div>
        <Skeleton className="mx-auto aspect-[4/5] w-full max-w-sm rounded-[2rem]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </main>
  );
}
