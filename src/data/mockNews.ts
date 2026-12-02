import type { CategorySlug, NewsArticle, SortOption } from "@/types/news";

export const mockNews: NewsArticle[] = [
  {
    id: "1",
    slug: "react-compiler-goes-stable",
    title: "React Compiler Goes Stable: What Changes for Your Codebase",
    excerpt:
      "Automatic memoization is now production-ready. Here's how to adopt it incrementally and what patterns to drop.",
    content: [
      "The React team has marked the React Compiler as stable, bringing automatic memoization to every component without manual useMemo or useCallback calls.",
      "Teams can opt in per directory, making it practical to migrate large codebases gradually. The compiler bails out safely when it detects code that breaks the Rules of React.",
      "Early adopters report fewer re-renders and noticeably simpler components, with most of the gains coming from removing defensive memoization that had accumulated over the years.",
    ],
    category: "frontend",
    author: { name: "Ava Chen", role: "Frontend Editor" },
    publishedAt: "2026-11-30T09:00:00Z",
    readTime: 6,
    image: "/images/frontend.svg",
    tags: ["react", "performance", "compiler"],
    views: 48200,
    featured: true,
    trending: true,
  },
  {
    id: "2",
    slug: "postgres-18-async-io",
    title: "Postgres 18 Ships Async I/O and Faster Vacuum",
    excerpt:
      "The latest Postgres release rethinks disk reads with asynchronous I/O, delivering big wins for read-heavy workloads.",
    content: [
      "Postgres 18 introduces an asynchronous I/O subsystem that lets the database issue multiple reads concurrently instead of waiting on each one.",
      "Benchmarks show sequential scans and vacuum operations completing significantly faster on cloud block storage, where latency dominates.",
      "Upgrading is straightforward with pg_upgrade, though operators should review the new io_method setting before rolling out to production.",
    ],
    category: "backend",
    author: { name: "Marcus Webb", role: "Backend Correspondent" },
    publishedAt: "2026-11-29T14:30:00Z",
    readTime: 8,
    image: "/images/backend.svg",
    tags: ["postgres", "databases", "performance"],
    views: 31950,
    featured: true,
  },
  {
    id: "3",
    slug: "npm-supply-chain-worm",
    title: "Self-Replicating Worm Hits npm: How to Check Your Lockfile",
    excerpt:
      "A worm spreading through compromised maintainer tokens has touched hundreds of packages. Here's a quick triage checklist.",
    content: [
      "Security researchers have identified a self-propagating worm that steals npm tokens from CI environments and publishes malicious versions of packages the victim maintains.",
      "Affected versions run a postinstall script that exfiltrates environment variables. Most registries have since unpublished the compromised releases.",
      "Audit your lockfiles, rotate tokens, and consider enforcing trusted publishing and disabling install scripts in CI where possible.",
    ],
    category: "security",
    author: { name: "Priya Nair", role: "Security Reporter" },
    publishedAt: "2026-11-29T08:15:00Z",
    readTime: 5,
    image: "/images/security.svg",
    tags: ["npm", "supply-chain", "incident"],
    views: 67400,
    featured: true,
    trending: true,
  },
  {
    id: "4",
    slug: "small-models-big-context",
    title: "Small Models, Big Context: The Rise of On-Device LLMs",
    excerpt:
      "Sub-4B parameter models now handle long contexts on laptops. We tested five of them on real coding tasks.",
    content: [
      "A new generation of compact language models runs comfortably on consumer hardware while supporting context windows that once required data-center GPUs.",
      "In our tests, the best performers handled refactoring and test generation tasks surprisingly well, though they still struggle with multi-file reasoning.",
      "For privacy-sensitive codebases, on-device models are becoming a realistic option for everyday assistance.",
    ],
    category: "ai-ml",
    author: { name: "Leo Martins", role: "AI Editor" },
    publishedAt: "2026-11-28T16:45:00Z",
    readTime: 9,
    image: "/images/ai-ml.svg",
    tags: ["llm", "on-device", "benchmarks"],
    views: 52300,
    featured: true,
    trending: true,
  },
  {
    id: "5",
    slug: "kubernetes-sidecars-native",
    title: "Native Sidecars Change How You Design Kubernetes Pods",
    excerpt:
      "With native sidecar containers now GA, startup ordering and graceful shutdown finally behave the way you'd expect.",
    content: [
      "Native sidecars are init containers with a restart policy of Always, letting them start before and stop after your main application container.",
      "This fixes long-standing issues with service meshes and log shippers that exited too early or blocked Job completion.",
      "Migrating is mostly a matter of moving sidecar definitions into initContainers and setting restartPolicy accordingly.",
    ],
    category: "devops",
    author: { name: "Sofia Kowalski", role: "Platform Writer" },
    publishedAt: "2026-11-28T10:00:00Z",
    readTime: 7,
    image: "/images/devops.svg",
    tags: ["kubernetes", "containers", "platform"],
    views: 21800,
    featured: true,
  },
  {
    id: "6",
    slug: "swift-6-concurrency-migration",
    title: "Lessons From Migrating a Large App to Swift 6 Concurrency",
    excerpt:
      "Strict data-race checking caught real bugs — and created a lot of noise. A practical migration playbook.",
    content: [
      "Swift 6's strict concurrency mode turns potential data races into compile-time errors, which is great for correctness and painful for legacy code.",
      "The team behind a popular finance app shares how they migrated module by module, using approachable concurrency settings to reduce friction.",
      "Their biggest tip: annotate your UI layer with @MainActor early, then work outward toward networking and persistence.",
    ],
    category: "mobile",
    author: { name: "Hannah Ortiz", role: "Mobile Editor" },
    publishedAt: "2026-11-27T12:20:00Z",
    readTime: 10,
    image: "/images/mobile.svg",
    tags: ["swift", "ios", "concurrency"],
    views: 14600,
    featured: true,
  },
  {
    id: "7",
    slug: "maintainer-funding-report",
    title: "Open Source Maintainer Funding Report: Progress, Slowly",
    excerpt:
      "More companies are paying maintainers, but critical infrastructure projects still rely on a handful of volunteers.",
    content: [
      "An annual survey of maintainers shows modest growth in sponsorship and foundation grants, concentrated among the most visible projects.",
      "Respondents maintaining widely used but low-profile libraries reported the highest burnout and the lowest funding.",
      "The report recommends dependency-weighted funding models that route money toward the packages companies actually rely on.",
    ],
    category: "open-source",
    author: { name: "Daniel Kim", role: "Community Reporter" },
    publishedAt: "2026-11-26T09:40:00Z",
    readTime: 6,
    image: "/images/open-source.svg",
    tags: ["funding", "maintainers", "community"],
    views: 9800,
  },
  {
    id: "8",
    slug: "edge-functions-cold-starts",
    title: "We Measured Cold Starts Across Five Edge Platforms",
    excerpt:
      "Edge runtimes promise near-zero cold starts. Our benchmarks show where that holds — and where it doesn't.",
    content: [
      "We deployed identical functions to five edge platforms and measured cold and warm latency from twelve regions.",
      "Isolate-based runtimes consistently started in single-digit milliseconds, while container-based offerings varied widely depending on region.",
      "Bundle size remained the strongest predictor of cold-start time, regardless of platform.",
    ],
    category: "cloud",
    author: { name: "Marcus Webb", role: "Backend Correspondent" },
    publishedAt: "2026-11-25T15:10:00Z",
    readTime: 8,
    image: "/images/cloud.svg",
    tags: ["edge", "serverless", "benchmarks"],
    views: 27300,
    trending: true,
  },
  {
    id: "9",
    slug: "css-anchor-positioning-everywhere",
    title: "CSS Anchor Positioning Lands in Every Major Browser",
    excerpt:
      "Tooltips and popovers without JavaScript positioning libraries are finally a cross-browser reality.",
    content: [
      "With the final major browser shipping support, CSS anchor positioning is now usable without polyfills for most audiences.",
      "Combined with the popover attribute, developers can build accessible menus and tooltips with zero layout JavaScript.",
      "Fallback positions via position-try make it easy to keep floating elements on screen near viewport edges.",
    ],
    category: "frontend",
    author: { name: "Ava Chen", role: "Frontend Editor" },
    publishedAt: "2026-11-24T11:00:00Z",
    readTime: 4,
    image: "/images/frontend.svg",
    tags: ["css", "browsers", "web-platform"],
    views: 35100,
  },
  {
    id: "10",
    slug: "opentelemetry-profiling-signal",
    title: "OpenTelemetry Adds Profiling as a Fourth Signal",
    excerpt:
      "Traces, metrics, logs — and now continuous profiles, correlated end-to-end in a vendor-neutral format.",
    content: [
      "OpenTelemetry's profiling signal reached a stable data model, letting teams ship CPU and memory profiles alongside existing telemetry.",
      "The headline feature is correlation: jump from a slow span directly to the flame graph captured during that request.",
      "Collector support is available today, with language SDKs rolling out over the coming months.",
    ],
    category: "devops",
    author: { name: "Sofia Kowalski", role: "Platform Writer" },
    publishedAt: "2026-11-23T13:30:00Z",
    readTime: 6,
    image: "/images/devops.svg",
    tags: ["observability", "opentelemetry", "profiling"],
    views: 18700,
  },
  {
    id: "11",
    slug: "passkeys-adoption-playbook",
    title: "A Practical Passkeys Adoption Playbook for Web Apps",
    excerpt:
      "Passkeys reduce account takeover dramatically. Here's how to roll them out without locking anyone out.",
    content: [
      "Passkeys replace passwords with public-key credentials synced across a user's devices, making phishing far harder.",
      "Successful rollouts start by offering passkeys as an additional sign-in method, then nudging users after a successful password login.",
      "Keep robust account recovery flows in place — they become the new attack surface once passwords are gone.",
    ],
    category: "security",
    author: { name: "Priya Nair", role: "Security Reporter" },
    publishedAt: "2026-11-22T10:05:00Z",
    readTime: 7,
    image: "/images/security.svg",
    tags: ["auth", "passkeys", "webauthn"],
    views: 22900,
  },
  {
    id: "12",
    slug: "rust-in-the-linux-kernel-milestone",
    title: "Rust in the Linux Kernel Hits a New Milestone",
    excerpt:
      "The first Rust-written subsystem driver ships enabled by default in a mainline release.",
    content: [
      "A Rust-based driver is now enabled by default in the mainline kernel, marking a turning point for the language's role in Linux.",
      "Maintainers credit improved abstractions and better tooling for making Rust code reviewable by long-time C developers.",
      "Debate continues, but the trajectory toward more memory-safe kernel code looks clear.",
    ],
    category: "open-source",
    author: { name: "Daniel Kim", role: "Community Reporter" },
    publishedAt: "2026-11-21T08:00:00Z",
    readTime: 5,
    image: "/images/open-source.svg",
    tags: ["rust", "linux", "kernel"],
    views: 41200,
    trending: true,
  },
];

const byNewest = (a: NewsArticle, b: NewsArticle) =>
  Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

export function getAllNews(): NewsArticle[] {
  return [...mockNews].sort(byNewest);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return mockNews.find((article) => article.slug === slug);
}

export function getNewsByCategory(category: CategorySlug): NewsArticle[] {
  return getAllNews().filter((article) => article.category === category);
}

export function getFeaturedNews(limit = 3): NewsArticle[] {
  return getAllNews()
    .filter((article) => article.featured)
    .slice(0, limit);
}

export function getTrendingNews(limit?: number): NewsArticle[] {
  const articles = [...mockNews]
    .filter((article) => article.trending)
    .sort((a, b) => b.views - a.views);
  return limit === undefined ? articles : articles.slice(0, limit);
}

export function getLatestNews(limit = 6): NewsArticle[] {
  return getAllNews().slice(0, limit);
}

export function getRelatedNews(article: NewsArticle, limit = 3): NewsArticle[] {
  return getAllNews()
    .filter(
      (candidate) =>
        candidate.id !== article.id &&
        (candidate.category === article.category ||
          candidate.tags.some((tag) => article.tags.includes(tag))),
    )
    .slice(0, limit);
}

export function searchNews({
  query,
  category,
  sort = "latest",
}: {
  query?: string;
  category?: CategorySlug;
  sort?: SortOption;
}): NewsArticle[] {
  const needle = query?.trim().toLowerCase();

  const results = mockNews.filter((article) => {
    if (category && article.category !== category) return false;
    if (!needle) return true;
    return (
      article.title.toLowerCase().includes(needle) ||
      article.excerpt.toLowerCase().includes(needle) ||
      article.tags.some((tag) => tag.includes(needle))
    );
  });

  switch (sort) {
    case "oldest":
      return results.sort((a, b) => -byNewest(a, b));
    case "popular":
      return results.sort((a, b) => b.views - a.views);
    default:
      return results.sort(byNewest);
  }
}
