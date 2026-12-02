import type { NavItem } from "@/types/news";

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Explore", href: "/explore" },
  { title: "Trending", href: "/trending" },
  { title: "Weekly Debug", href: "/weekly-debug" },
  { title: "About", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { title: "Explore", href: "/explore" },
      { title: "Weekly Debug", href: "/weekly-debug" },
      { title: "Trending", href: "/trending" },
    ],
  },
  {
    title: "Categories",
    items: [
      { title: "Frontend", href: "/category/frontend" },
      { title: "Backend", href: "/category/backend" },
      { title: "AI & ML", href: "/category/ai-ml" },
      { title: "Security", href: "/category/security" },
    ],
  },
  {
    title: "Company",
    items: [{ title: "About", href: "/about" }],
  },
];
