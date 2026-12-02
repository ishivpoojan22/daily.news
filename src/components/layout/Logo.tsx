import { CodeXml } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
      <CodeXml aria-hidden className="size-6 text-accent" strokeWidth={2.5} />
      <span className="text-lg">
        DailyDebugging
      </span>
      <span className="sr-only">{siteConfig.name} home</span>
    </Link>
  );
}
