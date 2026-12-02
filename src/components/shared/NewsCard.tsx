import { ArrowUpRight, Clock, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";
import { CategoryBadge } from "./CategoryBadge";

type Variant = "default" | "horizontal" | "featured" | "compact";

export function NewsCard({
  article,
  variant = "default",
  className,
}: {
  article: NewsArticle;
  variant?: Variant;
  className?: string;
}) {
  const href = `/news/${article.slug}`;

  const meta = (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      <span className="inline-flex items-center gap-1">
        <Clock className="size-3.5" />
        {article.readTime} min read
      </span>
      <span className="inline-flex items-center gap-1">
        <Eye className="size-3.5" />
        {formatNumber(article.views)}
      </span>
    </div>
  );

  if (variant === "compact") {
    return (
      <article
        className={cn(
          "min-w-0 rounded-lg border border-border bg-card hover:border-accent",
          className,
        )}
      >
        <Link href={href} scroll={false} className="flex items-center gap-2 p-2">
          <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-surface">
            <Image src={article.image} alt="" fill sizes="40px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold leading-snug">
              {article.title}
            </h3>
            <p className="mt-1 flex flex-wrap items-center gap-x-1 text-xs text-muted">
              <ArrowUpRight className="size-3 shrink-0" />
              <span className="truncate">{article.author.name}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </p>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "featured") {
    return (
      <article
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border bg-card",
          className,
        )}
      >
        <div className="absolute right-4 top-4 z-10">
          <CategoryBadge category={article.category} />
        </div>
        <Link href={href} scroll={false} className="block">
          <div className="relative aspect-video">
            <Image
              src={article.image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-3 p-6 sm:p-8">
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl">
              {article.title}
            </h3>
            <p className="line-clamp-2 max-w-2xl text-muted">{article.excerpt}</p>
            <p className="text-sm text-muted">
              By {article.author.name} · {formatDate(article.publishedAt)} ·{" "}
              {article.readTime} min read
            </p>
          </div>
        </Link>
      </article>
    );
  }

  const horizontal = variant === "horizontal";

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card hover:shadow-lg",
        className,
      )}
    >
      <div className="absolute right-3 top-3 z-10">
        <CategoryBadge category={article.category} />
      </div>
      <Link
        href={href}
        scroll={false}
        className={cn("block", horizontal && "flex flex-col sm:flex-row")}
      >
        <div className={cn("relative aspect-video overflow-hidden", horizontal && "sm:w-2/5")}>
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className={cn("space-y-3 p-5", horizontal && "sm:flex-1")}>
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug">
            {article.title}
          </h3>
          <p className="line-clamp-2 text-sm text-muted">{article.excerpt}</p>
          {meta}
        </div>
      </Link>
    </article>
  );
}
