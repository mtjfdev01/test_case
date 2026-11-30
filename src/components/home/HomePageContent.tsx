"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import HomeHero from "@/components/home/HomeHero";

const HomeBelowHero = dynamic(() => import("@/components/home/HomeBelowHero"), {
  ssr: false,
  loading: () => (
    <div
      className="min-h-[45vh] w-full bg-[var(--color-page-bg)]"
      aria-busy="true"
      aria-label="Loading page content"
    />
  ),
});

/**
 * Paint the hero first, then pull in the heavier below-fold homepage bundle.
 */
export default function HomePageContent() {
  const [loadRest, setLoadRest] = useState(false);

  const revealRest = useCallback(() => {
    setLoadRest(true);
  }, []);

  useEffect(() => {
    // Safety: never leave the rest of the page blank if onReady is delayed.
    const fallback = window.setTimeout(revealRest, 1200);
    return () => window.clearTimeout(fallback);
  }, [revealRest]);

  return (
    <>
      <HomeHero
        onReady={() => {
          // Let the hero commit/paint, then start loading the rest.
          window.requestAnimationFrame(() => {
            window.setTimeout(revealRest, 0);
          });
        }}
      />
      {loadRest ? (
        <HomeBelowHero />
      ) : (
        <div className="min-h-[45vh] w-full bg-[var(--color-page-bg)]" aria-hidden />
      )}
    </>
  );
}
