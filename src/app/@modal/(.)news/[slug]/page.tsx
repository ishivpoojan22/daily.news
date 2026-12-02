import { Clock, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryBadge } from "@/components/shared/CategoryBadge";
import { ArticleModal } from "@/components/shared/ArticleModal";
import { getNewsBySlug } from "@/data/mockNews";
import { formatDate, formatNumber } from "@/lib/utils";

export { generateMetadata, generateStaticParams } from "@/app/news/[slug]/page";

export default function ArticleModalPage({ params }: PageProps<"/news/[slug]">) {
  return (
    <ArticleModal>
      <Suspense fallback={<p id="article-modal-title" className="p-6">Loading article...</p>}>
        <ArticleContent params={params} />
      </Suspense>
    </ArticleModal>
  );
}

async function ArticleContent({ params }: { params: PageProps<"/news/[slug]">["params"] }) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  return (
    <div className="flex flex-col md:flex-row">
        <article className="min-w-0 flex-1 p-6 sm:p-8">
          <CategoryBadge category={article.category} />
          <h1 id="article-modal-title" className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{article.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span className="flex items-center gap-1">
              <Clock className="size-4" /> {article.readTime} min read
            </span>
            <span className="flex items-center gap-1">
              <Eye className="size-4" /> {formatNumber(article.views)} views
            </span>
          </div>
          <div className="relative mt-6 aspect-video overflow-hidden rounded-lg bg-surface">
            <Image
              src={article.image}
              alt=""
              fill
              sizes="(min-width: 768px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-6 space-y-5 text-base leading-relaxed">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
            {article.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/explore?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border px-3 py-1 text-sm text-muted hover:text-foreground"
                >
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        </article>
        <aside className="border-t border-border p-6 md:w-64 md:border-l md:border-t-0">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted">Written by</p>
            <p className="mt-2 text-lg font-bold">{article.author.name}</p>
            <p className="mt-1 text-sm text-muted">{article.author.role}</p>
          </div>
        </aside>
    </div>
  );
}
