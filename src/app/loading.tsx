import { Skeleton } from "@/components/ui/Skeleton";
import { NewsGridSkeleton } from "@/components/explore/NewsGrid";

export default function Loading() {
  return (
    <div className="container-page space-y-8 py-16" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-5 w-1/2" />
      <NewsGridSkeleton />
    </div>
  );
}
