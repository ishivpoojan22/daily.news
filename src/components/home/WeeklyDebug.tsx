import { ArrowRight, Bug, Lightbulb } from "lucide-react";
import Link from "next/link";
import { getLatestWeeklyDebug } from "@/data/mockWeeklyDebug";
import { formatDate } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/Button";

export function WeeklyDebug() {
  const issue = getLatestWeeklyDebug();

  return (
    <section className="container-page py-16">
      <div className="grid overflow-hidden rounded-2xl bg-zinc-900 text-white lg:grid-cols-2 dark:bg-zinc-900/60 dark:ring-1 dark:ring-zinc-800">
        <div className="space-y-5 p-8 sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
            <Bug className="size-3.5" /> Weekly Debug · Issue #{issue.issueNumber}
          </span>
          <h2 className="text-3xl font-bold tracking-tight">{issue.title}</h2>
          <p className="text-white/70">{issue.summary}</p>
          <p className="text-sm text-white/50">{formatDate(issue.publishedAt)}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/weekly-debug/${issue.slug}`}
              className={buttonVariants({ size: "lg" })}
            >
              Read this issue <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/weekly-debug"
              className={buttonVariants({
                size: "lg",
                variant: "ghost",
                className: "text-white hover:bg-white/10 dark:hover:bg-white/10",
              })}
            >
              All issues
            </Link>
          </div>
        </div>
        <div className="space-y-4 border-t border-white/10 bg-white/5 p-8 sm:p-12 lg:border-l lg:border-t-0">
          <h3 className="flex items-center gap-2 font-semibold">
            <Lightbulb className="size-4 text-amber-400" /> Tip of the week: {issue.tip.title}
          </h3>
          <pre className="overflow-x-auto rounded-lg bg-black/50 p-4 font-mono text-sm text-emerald-300">
            <code>{issue.tip.code}</code>
          </pre>
          <p className="text-sm text-white/70">{issue.tip.explanation}</p>
        </div>
      </div>
    </section>
  );
}
