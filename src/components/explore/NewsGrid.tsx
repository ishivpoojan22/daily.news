import { SearchX } from "lucide-react";
import type { NewsArticle } from "@/types/news";
import { NewsCard } from "@/components/shared/NewsCard";
import { NewsCardSkeleton } from "@/components/ui/Skeleton";

export function NewsGrid({ articles }: { articles: NewsArticle[] }) {
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border py-20 text-center">
        <SearchX className="mb-4 size-10 text-muted" />
        <h3 className="font-semibold">No articles found</h3>
        <p className="mt-1 text-sm text-muted">Try a different search term or category.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}
    </div>
  );
}

export function NewsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {Array.from({ length: count }, (_, i) => (
        <NewsCardSkeleton key={i} />
      ))}
    </div>
  );
}
