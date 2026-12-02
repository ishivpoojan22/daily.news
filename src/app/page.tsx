import { LatestNews } from "@/components/home/LatestNews";
import { TopStories } from "@/components/home/TopStories";
// import { TrendingNews } from "@/components/home/TrendingNews";
// import { WeeklyDebug } from "@/components/home/WeeklyDebug";

export default function HomePage() {
  return (
    <div className="container-page space-y-5 py-5">
      <TopStories />
      <LatestNews />
      {/*
      <aside className="space-y-5 border-t border-border pt-5 lg:w-72 lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
        <TrendingNews limit={6} />
        <WeeklyDebug />
      </aside>
      */}
    </div>
  );
}
