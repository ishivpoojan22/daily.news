import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
      <Image src="/logos/logo.svg" alt="" width={32} height={32} />
      <span className="text-lg">
        Daily<span className="text-primary">Debugging</span>
      </span>
      <span className="sr-only">{siteConfig.name} home</span>
    </Link>
  );
}
