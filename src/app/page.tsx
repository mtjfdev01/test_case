import type { Metadata } from "next";
import { homeShareMetadata } from "@/lib/seo";
import HomeHero from "@/components/home/HomeHero";
import HomeBelowHero from "@/components/home/HomeBelowHero";

export const metadata: Metadata = homeShareMetadata();

export default function HomePage() {
  return (
    <main className="relative w-full max-w-full overflow-x-clip bg-[var(--color-page-bg)]">
      <HomeHero />
      <HomeBelowHero />
    </main>
  );
}
