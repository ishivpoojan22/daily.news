import { Flame } from "lucide-react";
import { getFeaturedNews } from "@/data/mockNews";
import { NewsCard } from "@/components/shared/NewsCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function TopStories() {
  const [lead, ...rest] = getFeaturedNews(3);
  if (!lead) return null;

  return (
    <section className="container-page py-16">
      <SectionHeading
        title="Top stories"
        icon={<Flame className="size-6 text-orange-500" />}
      />
      <div className="grid gap-6 lg:grid-cols-5">
        <NewsCard article={lead} variant="featured" className="lg:col-span-3" />
        <div className="grid gap-6 lg:col-span-2">
          {rest.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
