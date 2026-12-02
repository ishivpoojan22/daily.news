import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategory, isCategorySlug } from "@/config/categories";
import { siteConfig } from "@/config/site";
import { searchNews } from "@/data/mockNews";
import { getSearchParam, paginate } from "@/lib/utils";
import type { SortOption } from "@/types/news";
import { NewsFilters } from "@/components/explore/NewsFilters";
import { NewsGrid, NewsGridSkeleton } from "@/components/explore/NewsGrid";
import { Sidebar } from "@/components/explore/Sidebar";
import { Pagination } from "@/components/shared/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Explore",
  description: "Search and filter every story on DailyDebugging.",
};

const SORTS: SortOption[] = ["latest", "oldest", "popular"];

export default function ExplorePage({ searchParams }: PageProps<"/explore">) {
  return (
    <div className="container-page py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Explore</h1>
        <p className="mt-2 text-muted">
          Search, filter, and sort every story we&apos;ve published.
        </p>
      </header>
      {/* searchParams is request-time data, so only this subtree waits on it. */}
      <Suspense fallback={<ExploreFallback />}>
        <ExploreResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ExploreResults({
  searchParams,
}: {
  searchParams: PageProps<"/explore">["searchParams"];
}) {
  const params = await searchParams;
  const query = getSearchParam(params.q)?.trim() || undefined;
  const rawCategory = getSearchParam(params.category);
  const category = rawCategory && isCategorySlug(rawCategory) ? rawCategory : undefined;
  const rawSort = getSearchParam(params.sort) as SortOption | undefined;
  const sort: SortOption = rawSort && SORTS.includes(rawSort) ? rawSort : "latest";
  const page = Number(getSearchParam(params.page)) || 1;

  const results = searchNews({ query, category, sort });
  const { items, currentPage, totalPages } = paginate(
    results,
    page,
    siteConfig.articlesPerPage,
  );

  const hrefWith = (overrides: Record<string, string | undefined>) => {
    const next = new URLSearchParams();
    const merged = { q: query, category, sort: sort === "latest" ? undefined : sort, ...overrides };
    for (const [key, value] of Object.entries(merged)) {
      if (value) next.set(key, value);
    }
    const qs = next.toString();
    return qs ? `/explore?${qs}` : "/explore";
  };

  return (
    <div className="flex flex-col gap-10 lg:flex-row">
      <div className="order-2 lg:order-1 lg:w-64 lg:shrink-0">
        <Sidebar
          activeCategory={category}
          buildHref={(slug) => hrefWith({ category: slug })}
        />
      </div>
      <div className="order-1 min-w-0 flex-1 lg:order-2">
        {category && (
          <h2 className="mb-4 text-xl font-semibold">{getCategory(category)?.name}</h2>
        )}
        <NewsFilters
          query={query}
          category={category}
          sort={sort}
          resultCount={results.length}
          buildHref={(value) => hrefWith({ sort: value === "latest" ? undefined : value })}
        />
        <NewsGrid articles={items} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath="/explore"
          searchParams={{ q: query, category, sort: sort === "latest" ? undefined : sort }}
        />
      </div>
    </div>
  );
}

function ExploreFallback() {
  return (
    <div className="flex flex-col gap-10 lg:flex-row">
      <Skeleton className="order-2 h-96 lg:order-1 lg:w-64 lg:shrink-0" />
      <div className="order-1 min-w-0 flex-1 space-y-6 lg:order-2">
        <Skeleton className="h-10 w-full" />
        <NewsGridSkeleton />
      </div>
    </div>
  );
}
