import { Clock, Eye } from "lucide-react";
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
      <article className={cn("group flex gap-4", className)}>
        <Link href={href} className="relative block aspect-square w-20 shrink-0 overflow-hidden rounded-lg">
          <Image src={article.image} alt="" fill sizes="80px" className="object-cover" />
        </Link>
        <div className="min-w-0 space-y-1.5">
          <CategoryBadge category={article.category} />
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-primary">
            <Link href={href}>{article.title}</Link>
          </h3>
          {meta}
        </div>
      </article>
    );
  }

  if (variant === "featured") {
    return (
      <article
        className={cn(
          "group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl",
          className,
        )}
      >
        <Image
          src={article.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="relative space-y-3 p-6 text-white sm:p-8">
          <CategoryBadge category={article.category} />
          <h3 className="text-2xl font-bold leading-tight sm:text-3xl">
            <Link href={href} className="after:absolute after:inset-0">
              {article.title}
            </Link>
          </h3>
          <p className="line-clamp-2 max-w-2xl text-white/80">{article.excerpt}</p>
          <p className="text-sm text-white/70">
            By {article.author.name} · {formatDate(article.publishedAt)} ·{" "}
            {article.readTime} min read
          </p>
        </div>
      </article>
    );
  }

  const horizontal = variant === "horizontal";

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg hover:shadow-zinc-900/5",
        horizontal && "flex flex-col sm:flex-row",
        className,
      )}
    >
      <Link
        href={href}
        className={cn(
          "relative block overflow-hidden",
          horizontal ? "aspect-video sm:aspect-auto sm:w-2/5" : "aspect-video",
        )}
      >
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className={cn("space-y-3 p-5", horizontal && "sm:flex-1")}>
        <CategoryBadge category={article.category} />
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug group-hover:text-primary">
          <Link href={href}>{article.title}</Link>
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{article.excerpt}</p>
        {meta}
      </div>
    </article>
  );
}
