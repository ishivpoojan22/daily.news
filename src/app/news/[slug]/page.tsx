import { ArrowLeft, Clock, Eye } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsBySlug, getRelatedNews, mockNews } from "@/data/mockNews";
import { formatDate, formatNumber } from "@/lib/utils";
import { CategoryBadge } from "@/components/shared/CategoryBadge";
import { NewsCard } from "@/components/shared/NewsCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function generateStaticParams() {
  return mockNews.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [article.image],
    },
  };
}

export default async function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  const related = getRelatedNews(article);

  return (
    <article className="py-12">
      <div className="container-page max-w-3xl">
        <Link
          href="/explore"
          className="mb-8 inline-flex items-center gap-1 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to explore
        </Link>
        <CategoryBadge category={article.category} />
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{article.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-border py-4 text-sm text-muted">
          <span>
            By <span className="font-semibold text-foreground">{article.author.name}</span>,{" "}
            {article.author.role}
          </span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-4" /> {article.readTime} min read
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="size-4" /> {formatNumber(article.views)} views
          </span>
        </div>
      </div>

      <div className="container-page my-10 max-w-5xl">
        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image
            src={article.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="container-page max-w-3xl">
        <div className="space-y-6 text-lg leading-relaxed">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/explore?q=${encodeURIComponent(tag)}`}
                className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted hover:border-primary hover:text-primary"
              >
                #{tag}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {related.length > 0 && (
        <section className="container-page mt-20">
          <SectionHeading title="Related stories" href={`/category/${article.category}`} />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <NewsCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
