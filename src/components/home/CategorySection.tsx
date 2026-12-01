import { Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/config/categories";
import { getNewsByCategory } from "@/data/mockNews";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function CategorySection() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        title="Browse by category"
        description="Pick a lane and dive into the stories that matter for your stack."
        icon={<Layers className="size-6 text-primary" />}
        href="/explore"
        linkLabel="Explore all"
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl p-4 text-white"
          >
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
            <div className="relative">
              <h3 className="font-semibold">{category.name}</h3>
              <p className="text-xs text-white/75">
                {getNewsByCategory(category.slug).length} articles
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
