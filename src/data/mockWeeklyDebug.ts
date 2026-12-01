import type { WeeklyDebugIssue } from "@/types/news";

export const mockWeeklyDebug: WeeklyDebugIssue[] = [
  {
    slug: "issue-48-compilers-and-worms",
    issueNumber: 48,
    title: "Compilers, Worms, and Async I/O",
    summary:
      "React Compiler goes stable, an npm worm forces a lockfile audit, and Postgres 18 makes disk reads concurrent.",
    publishedAt: "2026-11-30T07:00:00Z",
    coverImage: "/images/weekly-debug.svg",
    highlights: [
      {
        title: "React Compiler is stable",
        description: "Automatic memoization lands for everyone — start deleting useMemo.",
        articleSlug: "react-compiler-goes-stable",
      },
      {
        title: "npm worm incident",
        description: "Rotate tokens and enable trusted publishing today.",
        articleSlug: "npm-supply-chain-worm",
      },
      {
        title: "Postgres 18 async I/O",
        description: "Concurrent reads mean faster scans on cloud storage.",
        articleSlug: "postgres-18-async-io",
      },
    ],
    tip: {
      title: "Block install scripts in CI",
      code: "npm ci --ignore-scripts",
      explanation:
        "Most supply-chain payloads run in postinstall. Disabling scripts in CI removes the easiest execution path.",
    },
  },
  {
    slug: "issue-47-edge-and-observability",
    issueNumber: 47,
    title: "Edge Cold Starts and the Fourth Signal",
    summary:
      "We benchmark edge runtimes, OpenTelemetry adds profiling, and CSS anchor positioning goes cross-browser.",
    publishedAt: "2026-11-23T07:00:00Z",
    coverImage: "/images/weekly-debug.svg",
    highlights: [
      {
        title: "Edge cold-start benchmarks",
        description: "Bundle size matters more than platform choice.",
        articleSlug: "edge-functions-cold-starts",
      },
      {
        title: "OpenTelemetry profiling",
        description: "Jump from slow spans straight to flame graphs.",
        articleSlug: "opentelemetry-profiling-signal",
      },
      {
        title: "Anchor positioning everywhere",
        description: "Ditch your tooltip positioning library.",
        articleSlug: "css-anchor-positioning-everywhere",
      },
    ],
    tip: {
      title: "Find what bloats your bundle",
      code: "npx source-map-explorer dist/**/*.js",
      explanation:
        "Visualize which modules dominate your output before optimizing cold starts.",
    },
  },
  {
    slug: "issue-46-rust-and-passkeys",
    issueNumber: 46,
    title: "Rust in the Kernel and Passwordless Futures",
    summary:
      "A Rust driver ships on by default in Linux, plus a step-by-step playbook for rolling out passkeys.",
    publishedAt: "2026-11-16T07:00:00Z",
    coverImage: "/images/weekly-debug.svg",
    highlights: [
      {
        title: "Rust kernel milestone",
        description: "Memory-safe drivers move into the mainstream.",
        articleSlug: "rust-in-the-linux-kernel-milestone",
      },
      {
        title: "Passkeys playbook",
        description: "Roll out passkeys without locking users out.",
        articleSlug: "passkeys-adoption-playbook",
      },
    ],
    tip: {
      title: "Bisect regressions automatically",
      code: "git bisect start HEAD v1.4.0 && git bisect run npm test",
      explanation:
        "Let git find the commit that broke your tests while you grab a coffee.",
    },
  },
];

export function getAllWeeklyDebug(): WeeklyDebugIssue[] {
  return [...mockWeeklyDebug].sort((a, b) => b.issueNumber - a.issueNumber);
}

export function getLatestWeeklyDebug(): WeeklyDebugIssue {
  return getAllWeeklyDebug()[0];
}

export function getWeeklyDebugBySlug(slug: string): WeeklyDebugIssue | undefined {
  return mockWeeklyDebug.find((issue) => issue.slug === slug);
}
