import { ArrowRight, Flame } from "lucide-react";
import Link from "next/link";
import { getFeaturedNews } from "@/data/mockNews";
import { TopStoryCard } from "@/components/shared/TopStoryCard";

export function TopStories() {
  const stories = getFeaturedNews(6);
  if (stories.length === 0) return null;

  return (
    <section
      aria-labelledby="top-stories-heading"
      className="space-y-4 border-b border-border pb-5"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span aria-hidden className="mt-0.5 h-16 w-2 shrink-0 rounded-full bg-primary" />
          <div>
            <div id="top-stories-heading" className="flex items-center gap-2 text-3xl font-bold tracking-tight">
              <Flame className="size-9 text-orange-400" />
              Top Stories
            </div>
            <p className="mt-0.5 text-md text-muted">
              The most important tech updates, handpicked for you.
            </p>
          </div>
        </div>
        <Link
          href="/explore"
          className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:text-foreground sm:inline-flex"
        >
          View all top stories <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((article, index) => (
          <TopStoryCard key={article.id} article={article} priority={index < 3} />
        ))}
      </div>
    </section>
  );
}
