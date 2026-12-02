import { Flame } from "lucide-react";
import type { Metadata } from "next";
import { TopStoryCard } from "@/components/shared/TopStoryCard";
import { getTrendingNews } from "@/data/mockNews";

export const metadata: Metadata = {
  title: "Trending",
  description: "Discover the trending developer news on DailyDebugging.",
};

export default function TrendingPage() {
  const articles = getTrendingNews();

  return (
    <div className="container-page py-12">
      <header className="mb-10">
        <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight sm:text-4xl">
          <Flame className="size-7 text-orange-400" />
          Trending News
        </h1>
        <p className="mt-2 text-muted">The most read and discussed stories.</p>
      </header>

      {articles.length > 0 ? (
        <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <TopStoryCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-muted">No trending news right now.</p>
      )}
    </div>
  );
}
