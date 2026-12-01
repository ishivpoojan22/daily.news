import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllWeeklyDebug, getWeeklyDebugBySlug } from "@/data/mockWeeklyDebug";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getAllWeeklyDebug().map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/weekly-debug/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const issue = getWeeklyDebugBySlug(slug);
  if (!issue) return { title: "Issue not found" };
  return {
    title: `Weekly Debug #${issue.issueNumber}: ${issue.title}`,
    description: issue.summary,
  };
}

export default async function WeeklyDebugIssuePage({
  params,
}: PageProps<"/weekly-debug/[slug]">) {
  const { slug } = await params;
  const issue = getWeeklyDebugBySlug(slug);
  if (!issue) notFound();

  const issues = getAllWeeklyDebug();
  const index = issues.findIndex((item) => item.slug === issue.slug);
  const newer = issues[index - 1];
  const older = issues[index + 1];

  return (
    <article className="container-page max-w-3xl py-12">
      <Link
        href="/weekly-debug"
        className="mb-8 inline-flex items-center gap-1 text-sm text-muted hover:text-primary"
      >
        <ArrowLeft className="size-4" /> All issues
      </Link>

      <div className="relative mb-8 aspect-[21/9] overflow-hidden rounded-2xl">
        <Image src={issue.coverImage} alt="" fill priority sizes="768px" className="object-cover" />
      </div>

      <p className="font-mono text-sm text-primary">
        Issue #{issue.issueNumber} ·{" "}
        <time dateTime={issue.publishedAt}>{formatDate(issue.publishedAt)}</time>
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight">{issue.title}</h1>
      <p className="mt-4 text-lg text-muted">{issue.summary}</p>

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">This week&apos;s highlights</h2>
        <ol className="space-y-4">
          {issue.highlights.map((highlight, i) => (
            <li key={highlight.title} className="flex gap-4 rounded-xl border border-border bg-card p-5">
              <span className="font-mono text-2xl font-bold text-primary">{i + 1}</span>
              <div>
                <h3 className="font-semibold">
                  {highlight.articleSlug ? (
                    <Link href={`/news/${highlight.articleSlug}`} className="hover:text-primary">
                      {highlight.title}
                    </Link>
                  ) : (
                    highlight.title
                  )}
                </h3>
                <p className="mt-1 text-sm text-muted">{highlight.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 rounded-2xl bg-zinc-900 p-8 text-white dark:ring-1 dark:ring-zinc-800">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Lightbulb className="size-5 text-amber-400" /> Debug tip: {issue.tip.title}
        </h2>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-black/50 p-4 font-mono text-sm text-emerald-300">
          <code>{issue.tip.code}</code>
        </pre>
        <p className="mt-4 text-white/70">{issue.tip.explanation}</p>
      </section>

      <nav aria-label="Issue navigation" className="mt-12 flex justify-between gap-4 border-t border-border pt-6 text-sm">
        {older ? (
          <Link href={`/weekly-debug/${older.slug}`} className="inline-flex items-center gap-1 hover:text-primary">
            <ArrowLeft className="size-4" /> #{older.issueNumber} {older.title}
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link href={`/weekly-debug/${newer.slug}`} className="inline-flex items-center gap-1 text-right hover:text-primary">
            #{newer.issueNumber} {newer.title} <ArrowRight className="size-4" />
          </Link>
        )}
      </nav>
    </article>
  );
}
