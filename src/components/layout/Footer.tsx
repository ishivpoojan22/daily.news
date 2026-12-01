import { Rss } from "lucide-react";
import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-zinc-50 dark:bg-zinc-950">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[2fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-muted">{siteConfig.description}</p>
          <a
            href={siteConfig.links.rss}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <Rss className="size-4" /> RSS feed
          </a>
        </div>

        {footerNav.map((section) => (
          <div key={section.title}>
            <h3 className="mb-3 text-sm font-semibold">{section.title}</h3>
            <ul className="space-y-2">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted hover:text-primary">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="container-page py-6 text-center text-xs text-muted">
          {siteConfig.name} · {siteConfig.tagline}
        </p>
      </div>
    </footer>
  );
}
