import { ArrowUpRight, Flame } from "lucide-react";
import Link from "next/link";
import { getTrendingNews } from "@/data/mockNews";
import { formatNumber } from "@/lib/utils";
import { getCategory } from "@/config/categories";

export function TrendingNews({ limit = 5 }: { limit?: number }) {
  const articles = getTrendingNews(limit);

  return (
    <section aria-labelledby="trending-heading">
      <div className="mb-3">
        <h2 id="trending-heading" className="flex items-center gap-2 text-lg font-bold">
          <Flame className="size-4 text-orange-400" />
          Trending
        </h2>
        <p className="mt-0.5 pl-6 text-sm text-muted">Most read and discussed this week.</p>
      </div>
      <ol className="divide-y divide-border">
        {articles.map((article, index) => (
          <li key={article.id} className="flex items-start gap-2.5 py-2">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-surface text-sm font-bold text-foreground">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold leading-snug">
                <Link href={`/news/${article.slug}`} scroll={false} className="hover:text-accent">{article.title}</Link>
              </h3>
              <p className="mt-1 text-xs text-muted">
                {formatNumber(article.views)} reads <span className="px-1">·</span>
                {getCategory(article.category)?.name}
              </p>
            </div>
            <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted" />
          </li>
        ))}
      </ol>
    </section>
  );
}
