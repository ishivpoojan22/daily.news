export const siteConfig = {
  name: "DailyDebugging",
  shortName: "DD",
  description:
    "Daily developer news, deep dives, and a weekly digest of the bugs, releases, and ideas shaping software.",
  url: "https://dailydebugging.dev",
  tagline: "Debug your feed. Ship with context.",
  links: {
    github: "https://github.com",
    x: "https://x.com",
    rss: "/rss.xml",
  },
  articlesPerPage: 6,
} as const;

export type SiteConfig = typeof siteConfig;
