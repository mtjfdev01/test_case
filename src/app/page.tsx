import type { Metadata } from "next";
import { homeShareMetadata } from "@/lib/seo";
import HomePageContent from "@/components/home/HomePageContent";

export const metadata: Metadata = homeShareMetadata();

export default function HomePage() {
  return (
    <main className="relative w-full max-w-full overflow-x-clip bg-[var(--color-page-bg)]">
      <HomePageContent />
    </main>
  );
}
