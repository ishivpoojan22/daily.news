import { ArrowRight, Bug } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllWeeklyDebug } from "@/data/mockWeeklyDebug";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Weekly Debug",
  description: "A weekly digest of the most important developer news plus a practical debugging tip.",
};

export default function WeeklyDebugPage() {
  const issues = getAllWeeklyDebug();

  return (
    <div className="container-page max-w-4xl py-12">
      <header className="mb-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Bug className="size-3.5" /> Every Sunday
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Weekly Debug</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          The week&apos;s most important stories, distilled — plus one debugging tip you can use
          on Monday morning.
        </p>
      </header>

      <ol className="space-y-6">
        {issues.map((issue) => (
          <li key={issue.slug}>
            <Link
              href={`/weekly-debug/${issue.slug}`}
              className="group block rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-zinc-900/5"
            >
              <div className="flex items-center justify-between text-sm text-muted">
                <span className="font-mono">Issue #{issue.issueNumber}</span>
                <time dateTime={issue.publishedAt}>{formatDate(issue.publishedAt)}</time>
              </div>
              <h2 className="mt-2 text-xl font-bold group-hover:text-primary">{issue.title}</h2>
              <p className="mt-2 text-muted">{issue.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Read issue
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
