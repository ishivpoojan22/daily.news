import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SortOption } from "@/types/news";
import { SearchBar } from "@/components/shared/SearchBar";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "popular", label: "Most popular" },
  { value: "oldest", label: "Oldest" },
];

export function NewsFilters({
  query,
  category,
  sort,
  resultCount,
  buildHref,
}: {
  query?: string;
  category?: string;
  sort: SortOption;
  resultCount: number;
  buildHref: (sort: SortOption) => string;
}) {
  return (
    <div className="mb-6 space-y-4">
      <SearchBar defaultValue={query} hiddenParams={{ category, sort: sort === "latest" ? undefined : sort }} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {resultCount} {resultCount === 1 ? "article" : "articles"}
          {query && (
            <>
              {" "}for <span className="font-semibold text-foreground">“{query}”</span>
            </>
          )}
        </p>
        <div className="flex gap-1 rounded-lg border border-border p-1" role="group" aria-label="Sort articles">
          {sortOptions.map((option) => (
            <Link
              key={option.value}
              href={buildHref(option.value)}
              aria-current={sort === option.value ? "true" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                sort === option.value
                  ? "bg-primary text-white"
                  : "text-muted hover:text-foreground",
              )}
            >
              {option.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
