export type CategorySlug =
  | "frontend"
  | "backend"
  | "devops"
  | "ai-ml"
  | "security"
  | "mobile"
  | "open-source"
  | "cloud";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  /** Tailwind classes for the badge background/text. */
  color: string;
  image: string;
}

export interface Author {
  name: string;
  role: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: CategorySlug;
  author: Author;
  publishedAt: string;
  readTime: number;
  image: string;
  tags: string[];
  views: number;
  featured?: boolean;
  trending?: boolean;
}

export interface WeeklyDebugHighlight {
  title: string;
  description: string;
  articleSlug?: string;
}

export interface WeeklyDebugIssue {
  slug: string;
  issueNumber: number;
  title: string;
  summary: string;
  publishedAt: string;
  coverImage: string;
  highlights: WeeklyDebugHighlight[];
  tip: {
    title: string;
    code: string;
    explanation: string;
  };
}

export type SortOption = "latest" | "oldest" | "popular";

export interface NavItem {
  title: string;
  href: string;
}
