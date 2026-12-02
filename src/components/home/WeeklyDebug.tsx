import { ArrowRight, CalendarDays, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getLatestWeeklyDebug } from "@/data/mockWeeklyDebug";
import { formatDate } from "@/lib/utils";

export function WeeklyDebug() {
  const issue = getLatestWeeklyDebug();

  return (
    <section className="rounded-xl border border-border bg-card p-3">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <Mail className="size-4 text-accent" />
        The Weekly Debug
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        A curated roundup of the biggest tech stories, trends and tools — every Sunday.
      </p>
      <Link
        href={`/weekly-debug/${issue.slug}`}
        className="mt-3 flex gap-3 rounded-lg border border-border bg-background p-2.5 hover:border-accent"
      >
        <Image
          src={issue.coverImage}
          alt=""
          width={56}
          height={64}
          className="h-16 w-14 shrink-0 rounded-md object-cover"
        />
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
            <span className="rounded bg-accent px-1.5 py-0.5 font-semibold text-background">
              Issue #{issue.issueNumber}
            </span>
            <span>{formatDate(issue.publishedAt)}</span>
          </span>
          <span className="mt-1.5 block text-sm font-semibold leading-snug">
            {issue.title}
          </span>
          <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent">
            Read the latest issue <ArrowRight className="size-3" />
          </span>
        </span>
      </Link>
      <Link
        href="/weekly-debug"
        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-foreground"
      >
        <CalendarDays className="size-3" />
        View past issues
        <ArrowRight className="size-3" />
      </Link>
    </section>
  );
}
