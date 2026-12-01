import type { Category, CategorySlug } from "@/types/news";

export const categories: Category[] = [
  {
    slug: "frontend",
    name: "Frontend",
    description: "Frameworks, browsers, CSS, and everything users touch.",
    color: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    image: "/images/frontend.svg",
  },
  {
    slug: "backend",
    name: "Backend",
    description: "APIs, databases, runtimes, and distributed systems.",
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    image: "/images/backend.svg",
  },
  {
    slug: "devops",
    name: "DevOps",
    description: "CI/CD, observability, and infrastructure as code.",
    color: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    image: "/images/devops.svg",
  },
  {
    slug: "ai-ml",
    name: "AI & ML",
    description: "Models, tooling, and applied machine learning.",
    color: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    image: "/images/ai-ml.svg",
  },
  {
    slug: "security",
    name: "Security",
    description: "Vulnerabilities, supply chain, and secure engineering.",
    color: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    image: "/images/security.svg",
  },
  {
    slug: "mobile",
    name: "Mobile",
    description: "iOS, Android, and cross-platform development.",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    image: "/images/mobile.svg",
  },
  {
    slug: "open-source",
    name: "Open Source",
    description: "Releases, maintainers, and community news.",
    color: "bg-lime-100 text-lime-700 dark:bg-lime-500/15 dark:text-lime-300",
    image: "/images/open-source.svg",
  },
  {
    slug: "cloud",
    name: "Cloud",
    description: "Platforms, serverless, and edge computing.",
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
    image: "/images/cloud.svg",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isCategorySlug(slug: string): slug is CategorySlug {
  return categories.some((category) => category.slug === slug);
}
