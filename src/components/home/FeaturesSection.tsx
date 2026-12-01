import { Filter, Newspaper, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast & focused",
    description: "Curated stories with just the context you need — no fluff, no clickbait.",
  },
  {
    icon: Filter,
    title: "Filter by stack",
    description: "Jump straight to frontend, backend, AI, security, and more.",
  },
  {
    icon: Newspaper,
    title: "Weekly Debug digest",
    description: "One issue a week with the highlights and a practical debugging tip.",
  },
];

export function FeaturesSection() {
  return (
    <section className="container-page py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-6">
            <div className="mb-4 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-5" />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
