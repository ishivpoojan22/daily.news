import Link from "next/link";
import { categories } from "@/config/categories";
import { getNewsByCategory } from "@/data/mockNews";
import { cn } from "@/lib/utils";
import { TrendingNews } from "@/components/home/TrendingNews";

export function Sidebar({
  activeCategory,
  buildHref,
}: {
  activeCategory?: string;
  buildHref: (category?: string) => string;
}) {
  const itemClasses =
    "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors";

  return (
    <aside className="space-y-6">
      <nav aria-label="Categories" className="rounded-xl border border-border bg-card p-4">
        <h2 className="mb-3 px-3 text-sm font-semibold uppercase tracking-wide text-muted">
          Categories
        </h2>
        <ul className="space-y-1">
          <li>
            <Link
              href={buildHref(undefined)}
              aria-current={!activeCategory ? "page" : undefined}
              className={cn(
                itemClasses,
                !activeCategory
                  ? "bg-primary/10 font-semibold text-primary"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-900",
              )}
            >
              All news
            </Link>
          </li>
          {categories.map((category) => {
            const active = activeCategory === category.slug;
            return (
              <li key={category.slug}>
                <Link
                  href={buildHref(category.slug)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    itemClasses,
                    active
                      ? "bg-primary/10 font-semibold text-primary"
                      : "hover:bg-zinc-100 dark:hover:bg-zinc-900",
                  )}
                >
                  {category.name}
                  <span className="text-xs text-muted">
                    {getNewsByCategory(category.slug).length}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <TrendingNews limit={4} />
    </aside>
  );
}
