import { Code, Compass, Heart } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/config/categories";
import { siteConfig } from "@/config/site";
import { buttonVariants } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: `Why we built ${siteConfig.name} and how we curate developer news.`,
};

const values = [
  {
    icon: Compass,
    title: "Signal over noise",
    description: "We read the changelogs, RFCs, and incident reports so you get the context, not just the headline.",
  },
  {
    icon: Code,
    title: "Written by engineers",
    description: "Every story is written or reviewed by people who ship production software.",
  },
  {
    icon: Heart,
    title: "Community first",
    description: "We highlight maintainers and open-source work that keeps the ecosystem running.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-page max-w-4xl py-16">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
        About <span className="text-primary">{siteConfig.name}</span>
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        {siteConfig.name} is a daily news site for software developers. We cover{" "}
        {categories.length} areas of the stack — from{" "}
        {categories.slice(0, -1).map((c) => c.name).join(", ")} and{" "}
        {categories.at(-1)?.name} — and publish the Weekly Debug digest every Sunday.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-6">
            <Icon className="mb-4 size-6 text-primary" />
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted">{description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center">
        <h2 className="text-2xl font-bold">Start reading</h2>
        <p className="mt-2 text-muted">{siteConfig.tagline}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/explore" className={buttonVariants()}>Explore news</Link>
          <Link href="/weekly-debug" className={buttonVariants({ variant: "outline" })}>
            Weekly Debug
          </Link>
        </div>
      </div>
    </div>
  );
}
