import { ArrowRight, Newspaper } from "lucide-react";
import Link from "next/link";
import { getLatestNews } from "@/data/mockNews";
import { TopStoryCard } from "@/components/shared/TopStoryCard";

const categoryTabs = [
  { label: "All", href: "/" },
  { label: "AI", href: "/category/ai-ml" },
  { label: "Frontend", href: "/category/frontend" },
  { label: "Backend", href: "/category/backend" },
  { label: "DevOps", href: "/category/devops" },
  { label: "Cloud", href: "/category/cloud" },
  { label: "Security", href: "/category/security" },
];

export function LatestNews() {
  const articles = getLatestNews(10);

  return (
    <section aria-labelledby="latest-news-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span aria-hidden className="mt-0.5 h-7 w-1 shrink-0 rounded-full bg-primary" />
          <div>
            <h2 id="latest-news-heading" className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <Newspaper className="size-5 text-accent" />
              Latest News
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              The newest updates from across the tech world.
            </p>
          </div>
        </div>
        <nav aria-label="Filter news by category" className="flex flex-wrap gap-1">
          {categoryTabs.map((tab, index) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={index === 0 ? "page" : undefined}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                index === 0
                  ? "bg-accent text-background"
                  : "border border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <TopStoryCard key={article.id} article={article} />
        ))}
      </div>
      <div className="flex justify-center pt-1">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2 text-sm font-semibold text-background hover:opacity-90"
        >
          Load more <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
