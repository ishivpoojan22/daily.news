import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams = {},
}: {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  const hrefFor = (page: number) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (value) params.set(key, value);
    }
    if (page > 1) params.set("page", String(page));
    else params.delete("page");
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  };

  const linkClasses =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900";
  const disabledClasses = "pointer-events-none opacity-40";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <Link
        href={hrefFor(currentPage - 1)}
        aria-label="Previous page"
        aria-disabled={currentPage === 1}
        className={cn(linkClasses, currentPage === 1 && disabledClasses)}
      >
        <ChevronLeft className="size-4" />
      </Link>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={hrefFor(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={cn(
            linkClasses,
            page === currentPage &&
              "border-primary bg-primary text-white hover:bg-primary/90 dark:hover:bg-primary/90",
          )}
        >
          {page}
        </Link>
      ))}
      <Link
        href={hrefFor(currentPage + 1)}
        aria-label="Next page"
        aria-disabled={currentPage === totalPages}
        className={cn(linkClasses, currentPage === totalPages && disabledClasses)}
      >
        <ChevronRight className="size-4" />
      </Link>
    </nav>
  );
}
