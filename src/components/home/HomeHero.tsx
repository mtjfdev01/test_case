"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type HeroSlide = {
  id: string;
  headingTag: "h1" | "h2";
  mobileSrc: string;
  desktopSrc: string;
  imageAlt: string;
  mobileObjectPosition?: string;
  desktopObjectPosition?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  sub: string;
  desc: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

const QUOTE_CTA = { href: "/quote", label: "Get Quote" } as const;

const HERO_SLIDE: HeroSlide = {
  id: "folding-cartons",
  headingTag: "h1",
  mobileSrc: "/assets/images/packaging_mob.png",
  desktopSrc: "/assets/images/packaging-desk.png",
  imageAlt:
    "Assorted custom printed packaging — bakery boxes, skincare cartons, snack packs, gift boxes, and retail product packaging in pastel brand colors",
  eyebrow: "Packaging Made for Your Brand",
  title: "Custom Printed Box Packaging",
  sub: "Custom packaging made to fit your product, printed with your design, and finished to match your brand.",
  desc: "Custom printed packaging for U.S. brands, with foil stamping, embossing, and soft-touch finishes.",
  primary: { href: "/catalog", label: "Explore More Products" },
  secondary: QUOTE_CTA,
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      setIsDesktop(true);
      return;
    }

    try {
      const mq = window.matchMedia("(min-width: 1024px)");
      const sync = () => setIsDesktop(mq.matches);
      sync();

      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
      }

      if (typeof mq.addListener === "function") {
        mq.addListener(sync);
        return () => mq.removeListener(sync);
      }
    } catch {
      setIsDesktop(true);
    }
  }, []);

  return isDesktop;
}

function HeroSlidePhoto({ item }: { item: HeroSlide }) {
  const isDesktop = useIsDesktop();
  const showMobile = isDesktop !== true;
  const showDesktop = isDesktop !== false;

  return (
    <>
      {showMobile ? (
        <Image
          src={item.mobileSrc}
          alt={item.imageAlt}
          fill
          priority
          quality={95}
          sizes="(max-width: 1023px) 100vw, 0px"
          className={
            isDesktop === null
              ? "h-full w-full object-cover object-center lg:hidden"
              : "h-full w-full object-cover object-center"
          }
        />
      ) : null}
      {showDesktop ? (
        <Image
          src={item.desktopSrc}
          alt={item.imageAlt}
          fill
          priority
          quality={95}
          sizes="(min-width: 1024px) 70vw, 100vw"
          className={
            isDesktop === null
              ? "hidden h-full w-full object-cover object-center lg:block"
              : "h-full w-full object-cover object-center"
          }
        />
      ) : null}
    </>
  );
}

function SlideCopy({ slide, compact = false }: { slide: HeroSlide; compact?: boolean }) {
  const Heading = slide.headingTag;

  return (
    <div className={`min-w-0 max-w-full text-left text-white ${compact ? "w-full" : "max-w-[28rem] xl:max-w-xl"}`}>
      <p
        className={`flex items-center justify-start font-semibold uppercase tracking-[0.2em] !text-[#c5a059] ${
          compact ? "gap-2.5 text-[9.5px] max-[360px]:tracking-[0.16em]" : "gap-3.5 text-[11px] xl:text-xs"
        }`}
      >
        <span
          className={`shrink-0 rounded-full bg-gradient-to-r from-[#c5a059] to-[#ead9b8]/80 ${
            compact ? "h-[2px] w-7" : "h-[2px] w-10"
          }`}
          aria-hidden
        />
        <span className="min-w-0 leading-none !text-[#c5a059]">{slide.eyebrow}</span>
      </p>

      <Heading
        className={`font-[family-name:var(--font-playfair)] font-extrabold !text-white [text-wrap:balance] ${
          compact
            ? "mt-3 text-[1.95rem] leading-[1.08] tracking-[-0.01em] max-[360px]:text-[1.7rem] sm:text-[2.35rem]"
            : "mt-5 text-[2.55rem] leading-[1.06] tracking-[-0.015em] xl:text-[3rem]"
        }`}
      >
        <span className="block !text-white">{slide.title}</span>
        {slide.highlight ? (
          <span className="mt-1 block !text-[#ead9b8]">{slide.highlight}</span>
        ) : null}
      </Heading>

      <span
        className={`block bg-gradient-to-r from-[#c5a059] via-[#c5a059]/55 to-transparent ${
          compact ? "mt-3.5 h-px w-14" : "mt-5 h-px w-[4.5rem]"
        }`}
        aria-hidden
      />

      <p
        className={`max-w-[42ch] font-semibold leading-[1.45] !text-white/95 [text-wrap:pretty] ${
          compact ? "mt-3 max-w-[40ch] text-[13.5px] max-[360px]:text-[13px]" : "mt-5 text-[15px] xl:max-w-[46ch] xl:text-base xl:leading-[1.5]"
        }`}
      >
        {slide.sub}
      </p>

      {compact ? null : (
        <p className="mt-3.5 max-w-[38ch] text-sm leading-relaxed !text-white/75 xl:text-[15px]">{slide.desc}</p>
      )}

      <div
        className={`flex flex-nowrap items-center ${
          compact ? "mt-5 gap-2" : "mt-8 gap-3"
        }`}
      >
        <Link
          href={slide.primary.href}
          className={`inline-flex shrink-0 items-center rounded-full !bg-white font-semibold !text-[#132f2b] shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all hover:!bg-[#f7f3ea] hover:shadow-[0_12px_30px_rgba(0,0,0,0.28)] active:scale-[0.98] ${
            compact
              ? "gap-1.5 px-3.5 py-2.5 text-[12px] max-[360px]:px-3 max-[360px]:text-[11px]"
              : "gap-2 px-7 py-3.5 text-sm sm:px-8"
          }`}
        >
          {slide.primary.label}
          <svg
            className={`shrink-0 !text-[#132f2b] ${compact ? "h-3.5 w-3.5" : "h-4 w-4"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
        <Link
          href={slide.secondary.href}
          className={`inline-flex shrink-0 items-center rounded-full border border-[#c5a059]/75 bg-[#c5a059]/10 font-semibold !text-white transition-all hover:border-[#c5a059] hover:bg-[#c5a059]/20 active:scale-[0.98] ${
            compact
              ? "px-3.5 py-2.5 text-[12px] max-[360px]:px-3 max-[360px]:text-[11px]"
              : "px-6 py-3.5 text-sm sm:px-7"
          }`}
        >
          {slide.secondary.label}
        </Link>
      </div>
    </div>
  );
}

type HomeHeroProps = {
  onReady?: () => void;
};

export default function HomeHero({ onReady }: HomeHeroProps) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  return (
    <section
      id="home-hero"
      className="relative w-full max-w-full bg-[var(--color-page-bg)] px-1.5 pb-3 pt-2 sm:px-2.5 sm:pb-4 sm:pt-3 lg:px-3 lg:pb-5 lg:pt-3"
    >
      {/* Mobile: one merged card. Desktop: separate text + image panels. */}
      <div className="relative mx-auto flex max-w-[1400px] flex-col overflow-hidden rounded-[1.75rem] bg-[var(--dark-primary-green)] shadow-[0_18px_50px_rgba(19,47,43,0.14)] sm:rounded-[2rem] lg:grid lg:h-[min(72vh,640px)] lg:min-h-[560px] lg:grid-cols-[minmax(0,36%)_minmax(0,64%)] lg:items-stretch lg:gap-3 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:shadow-none">
        <div className="relative z-20 flex flex-none flex-col justify-center px-5 py-7 text-white sm:px-7 sm:py-8 lg:h-full lg:min-h-0 lg:overflow-hidden lg:rounded-[2rem] lg:bg-[var(--dark-primary-green)] lg:px-9 lg:py-12 lg:shadow-[0_18px_50px_rgba(19,47,43,0.14)] xl:px-12">
          <div className="lg:hidden">
            <SlideCopy slide={HERO_SLIDE} compact />
          </div>
          <div className="hidden lg:block">
            <SlideCopy slide={HERO_SLIDE} />
          </div>
        </div>

        <div className="relative h-[58svh] min-h-[360px] w-full overflow-hidden bg-[#f4f1ec] sm:min-h-[420px] lg:h-full lg:min-h-0 lg:rounded-[2rem] lg:shadow-[0_18px_50px_rgba(19,47,43,0.10)]">
          <div className="relative h-full w-full">
            <HeroSlidePhoto item={HERO_SLIDE} />
          </div>
        </div>
      </div>
    </section>
  );
}
