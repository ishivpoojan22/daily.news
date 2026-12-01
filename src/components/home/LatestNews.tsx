import { Newspaper } from "lucide-react";
import { getLatestNews } from "@/data/mockNews";
import { NewsCard } from "@/components/shared/NewsCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function LatestNews() {
  const articles = getLatestNews(6);

  return (
    <section>
      <SectionHeading
        title="Latest news"
        icon={<Newspaper className="size-6 text-primary" />}
        href="/explore"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {articles.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
