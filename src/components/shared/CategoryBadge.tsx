import Link from "next/link";
import { getCategory } from "@/config/categories";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types/news";

export function CategoryBadge({
  category,
  asLink = true,
  className,
}: {
  category: CategorySlug;
  asLink?: boolean;
  className?: string;
}) {
  const data = getCategory(category);
  if (!data) return null;

  const classes = cn(
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
    data.color,
    className,
  );

  return asLink ? (
    <Link href={`/category/${data.slug}`} className={cn(classes, "hover:opacity-80")}>
      {data.name}
    </Link>
  ) : (
    <span className={classes}>{data.name}</span>
  );
}
