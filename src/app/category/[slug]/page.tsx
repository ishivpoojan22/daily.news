import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/config/categories";
import { getNewsByCategory } from "@/data/mockNews";
import { cn } from "@/lib/utils";
import { NewsGrid } from "@/components/explore/NewsGrid";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Category not found" };
  return { title: `${category.name} news`, description: category.description };
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const articles = getNewsByCategory(category.slug);

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <Image src={category.image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="container-page relative py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/70">Category</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{category.name}</h1>
          <p className="mt-3 max-w-xl text-white/80">{category.description}</p>
          <p className="mt-4 text-sm text-white/60">
            {articles.length} {articles.length === 1 ? "article" : "articles"}
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        <nav aria-label="Other categories" className="mb-10 flex flex-wrap gap-2">
          {categories.map((item) => (
            <Link
              key={item.slug}
              href={`/category/${item.slug}`}
              aria-current={item.slug === category.slug ? "page" : undefined}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                item.slug === category.slug
                  ? "border-primary bg-primary text-white"
                  : "border-border text-muted hover:border-primary hover:text-primary",
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <NewsGrid articles={articles} />
      </div>
    </>
  );
}
