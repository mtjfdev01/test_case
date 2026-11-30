"use client";

import { useEffect } from "react";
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
  mobileSrc: "/assets/images/packaging_mob.webp",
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

function SlideCopy({
  slide,
  compact = false,
  onImage = false,
  as,
}: {
  slide: HeroSlide;
  compact?: boolean;
  onImage?: boolean;
  as?: "h1" | "p";
}) {
  const Heading = as ?? slide.headingTag;
  const light = onImage;

  return (
    <div
      className={`min-w-0 max-w-full text-left ${
        light ? "text-[#132f2b]" : "text-white"
      } ${compact ? "w-full" : "max-w-[28rem] xl:max-w-xl"}`}
    >
      <p
        className={`flex items-center justify-start font-semibold uppercase tracking-[0.2em] ${
          compact ? "gap-2.5 text-[13px] max-[360px]:text-[12px]" : "gap-3.5 text-[11px] xl:text-xs"
        }`}
      >
        <span
          className={`hero-text-flash-accent shrink-0 rounded-full ${
            compact ? "h-[2px] w-8" : "h-[2px] w-10"
          }`}
          aria-hidden
        />
        <span className="hero-text-flash min-w-0 leading-none">{slide.eyebrow}</span>
      </p>

      <Heading
        className={`font-[family-name:var(--font-playfair)] font-extrabold [text-wrap:balance] ${
          light ? "!text-[#0f241f]" : "!text-white"
        } ${
          compact
            ? "mt-4 text-[2.85rem] leading-[1.08] tracking-[-0.015em] max-[360px]:text-[2.45rem] sm:text-[3.1rem]"
            : "mt-5 text-[2.55rem] leading-[1.06] tracking-[-0.015em] xl:text-[3rem]"
        }`}
      >
        <span className={`block ${light ? "!text-[#0f241f]" : "!text-white"}`}>{slide.title}</span>
        {slide.highlight ? (
          <span className={`mt-1 block ${light ? "!text-[#8a6a2e]" : "!text-[#ead9b8]"}`}>
            {slide.highlight}
          </span>
        ) : null}
      </Heading>

      <span
        className={`hero-text-flash-accent block to-transparent ${
          compact ? "mt-3.5 h-px w-14" : "mt-5 h-px w-[4.5rem]"
        }`}
        aria-hidden
      />

      <p
        className={`max-w-[42ch] font-semibold leading-[1.45] [text-wrap:pretty] ${
          light ? "!text-[#1a2e28]/90" : "!text-white/95"
        } ${
          compact
            ? "mt-4 max-w-[44ch] text-[17px] leading-[1.5] max-[360px]:text-[16px]"
            : "mt-5 text-[15px] xl:max-w-[46ch] xl:text-base xl:leading-[1.5]"
        }`}
      >
        {slide.sub}
      </p>

      {compact ? null : (
        <p className="mt-3.5 max-w-[38ch] text-sm leading-relaxed !text-white/75 xl:text-[15px]">{slide.desc}</p>
      )}

      <div
        className={`flex items-center ${
          compact ? "mt-7 flex-wrap gap-2.5" : "mt-8 flex-nowrap gap-3"
        }`}
      >
        <Link
          href={slide.primary.href}
          className={`inline-flex items-center whitespace-nowrap rounded-full border border-[#1dd1a1] font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.18)] transition-all active:scale-[0.98] ${
            light
              ? "!bg-[#132f2b] !text-white hover:!bg-[#0f241f]"
              : "!bg-white !text-[#132f2b] hover:!bg-[#f7f3ea]"
          } ${
            compact
              ? "gap-1.5 px-5 py-3.5 text-[15px] max-[360px]:px-4 max-[360px]:text-[14px]"
              : "shrink-0 gap-2 px-7 py-3.5 text-sm sm:px-8"
          }`}
        >
          {compact ? "Explore Products" : slide.primary.label}
          <svg
            className={`h-4 w-4 shrink-0 ${light ? "!text-white" : "!text-[#132f2b]"}`}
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
          className={`inline-flex items-center whitespace-nowrap rounded-full border border-[#1dd1a1] font-semibold transition-all active:scale-[0.98] ${
            light
              ? "!bg-white/75 !text-[#132f2b] backdrop-blur-sm hover:!bg-white"
              : "bg-[#1dd1a1]/10 !text-white hover:bg-[#1dd1a1]/20"
          } ${
            compact
              ? "px-5 py-3.5 text-[15px] max-[360px]:px-4 max-[360px]:text-[14px]"
              : "shrink-0 px-6 py-3.5 text-sm sm:px-7"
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
    // Fallback if image callbacks are slow/cached oddly.
    const id = window.setTimeout(() => onReady?.(), 80);
    return () => window.clearTimeout(id);
  }, [onReady]);

  return (
    <section
      id="home-hero"
      className="relative w-full max-w-full overflow-x-clip bg-[var(--color-page-bg)] px-1.5 pb-3 pt-2 sm:px-2.5 sm:pb-4 sm:pt-3 lg:px-3 lg:pb-5 lg:pt-3"
    >
      {/* Mobile: image full-bleed width, natural height, text overlaid */}
      <div className="relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-[1.75rem] shadow-[0_18px_50px_rgba(19,47,43,0.14)] sm:rounded-[2rem] lg:hidden">
        <Image
          src={HERO_SLIDE.mobileSrc}
          alt={HERO_SLIDE.imageAlt}
          width={1080}
          height={2141}
          priority
          fetchPriority="high"
          quality={100}
          sizes="100vw"
          className="h-auto w-full"
          onLoadingComplete={() => onReady?.()}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-5 pt-7 sm:px-7 sm:pt-9">
          <div className="pointer-events-auto">
            <SlideCopy slide={HERO_SLIDE} compact onImage as="p" />
          </div>
        </div>
      </div>

      {/* Desktop: separate text + image panels */}
      <div className="relative mx-auto hidden max-w-[1400px] lg:grid lg:h-[min(72vh,640px)] lg:min-h-[560px] lg:grid-cols-[minmax(0,36%)_minmax(0,64%)] lg:items-stretch lg:gap-3">
        <div className="relative z-20 flex h-full flex-col justify-center overflow-hidden rounded-[2rem] bg-[var(--dark-primary-green)] px-9 py-12 text-white shadow-[0_18px_50px_rgba(19,47,43,0.14)] xl:px-12">
          <SlideCopy slide={HERO_SLIDE} as="h1" />
        </div>
        <div className="relative h-full min-h-0 overflow-hidden rounded-[2rem] bg-[#f4f1ec] shadow-[0_18px_50px_rgba(19,47,43,0.10)]">
          <Image
            src={HERO_SLIDE.desktopSrc}
            alt={HERO_SLIDE.imageAlt}
            fill
            priority
            fetchPriority="high"
            quality={95}
            sizes="70vw"
            className="object-cover object-center"
            onLoadingComplete={() => onReady?.()}
          />
        </div>
      </div>
    </section>
  );
}
