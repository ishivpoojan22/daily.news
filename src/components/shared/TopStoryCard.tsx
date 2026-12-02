import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";
import { CategoryBadge } from "./CategoryBadge";

export function TopStoryCard({
  article,
  priority = false,
}: {
  article: NewsArticle;
  priority?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card hover:border-accent">
      <Link href={`/news/${article.slug}`} scroll={false} className="flex h-full flex-col">
        <div className="relative aspect-video overflow-hidden bg-surface">
          <Image
            src={article.image}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <CategoryBadge
            category={article.category}
            asLink={false}
            className="absolute left-3 top-3 rounded-md bg-accent px-2 py-1 text-xs text-background"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <h3 className="line-clamp-2 h-12 text-base font-bold leading-6">
            {article.title}
          </h3>
          <p className="line-clamp-2 h-10 text-sm leading-5 text-muted">
            {article.excerpt}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-2 text-xs text-muted">
            <span className="inline-flex min-w-0 items-center gap-1">
              <ArrowUpRight className="size-3 shrink-0" />
              {article.author.name}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <Clock className="size-3" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
