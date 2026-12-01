import { TrendingUp } from "lucide-react";
import Link from "next/link";
import { getTrendingNews } from "@/data/mockNews";
import { formatNumber } from "@/lib/utils";
import { CategoryBadge } from "@/components/shared/CategoryBadge";

export function TrendingNews({ limit = 5 }: { limit?: number }) {
  const articles = getTrendingNews(limit);

  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
        <TrendingUp className="size-5 text-primary" />
        Trending now
      </h2>
      <ol className="space-y-5">
        {articles.map((article, index) => (
          <li key={article.id} className="group flex gap-4">
            <span className="text-3xl font-extrabold leading-none text-zinc-200 dark:text-zinc-800">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="space-y-1">
              <CategoryBadge category={article.category} />
              <h3 className="text-sm font-semibold leading-snug group-hover:text-primary">
                <Link href={`/news/${article.slug}`}>{article.title}</Link>
              </h3>
              <p className="text-xs text-muted">{formatNumber(article.views)} views</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
