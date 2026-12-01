import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SearchBar } from "@/components/shared/SearchBar";
import { buttonVariants } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-transparent to-transparent"
      />
      <div className="container-page py-20 text-center sm:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted">
          <Sparkles className="size-3.5 text-primary" />
          Fresh developer news, every single day
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          The news feed for people who{" "}
          <span className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-transparent">
            ship software
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          {siteConfig.description}
        </p>
        <SearchBar className="mx-auto mt-8 max-w-xl" />
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/explore" className={buttonVariants({ size: "lg" })}>
            Explore news <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/weekly-debug"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Read Weekly Debug
          </Link>
        </div>
      </div>
    </section>
  );
}
