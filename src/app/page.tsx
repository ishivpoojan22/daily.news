import { CategorySection } from "@/components/home/CategorySection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestNews } from "@/components/home/LatestNews";
import { TopStories } from "@/components/home/TopStories";
import { TrendingNews } from "@/components/home/TrendingNews";
import { WeeklyDebug } from "@/components/home/WeeklyDebug";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TopStories />
      <FeaturesSection />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_340px]">
        <LatestNews />
        <div className="lg:sticky lg:top-24 lg:self-start">
          <TrendingNews />
        </div>
      </section>
      <CategorySection />
      <WeeklyDebug />
    </>
  );
}
