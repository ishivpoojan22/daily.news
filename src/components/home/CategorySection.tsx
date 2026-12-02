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
            className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-xl p-4 text-white"
          >
            <Image
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-60" />
            <div className="relative">
              <h3 className="font-semibold">{category.name}</h3>
              <p className="text-xs text-white">
                {getNewsByCategory(category.slug).length} articles
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
