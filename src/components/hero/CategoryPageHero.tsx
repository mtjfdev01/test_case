"use client";

import { useMemo } from "react";
import PageHero from "@/components/hero/PageHero";
import type { PageHeroImage } from "@/components/hero/PageHeroMedia";
import { getCategoryPageConfig } from "@/data/categoryPages";
import { HOME_CARDS } from "@/data/homeCards";

type Props = {
  categorySlug: string | null | undefined;
};

function buildCategoryHeroImages(
  card: (typeof HOME_CARDS)[number] | undefined,
  bannerImages: string[],
): PageHeroImage[] {
  if (!card) return [];

  const slides = card.heroSlides ?? [];
  const seen = new Set<string>();
  const result: PageHeroImage[] = [];

  const push = (src: string | undefined, alt: string, priority?: boolean) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    result.push({ src, alt, priority });
  };

  const categoryLabel = card.heroTitle || card.title;

  slides.forEach((slide, idx) => {
    const src =
      slide.productImage ||
      (bannerImages.length > 0 ? bannerImages[idx % bannerImages.length] : undefined) ||
      card.image;
    const alt =
      slide.description?.replace(/\s+/g, " ").trim().slice(0, 120) ||
      `${slide.title || categoryLabel} — custom packaging example`;
    push(src, alt, idx === 0);
  });

  bannerImages.forEach((src, idx) => {
    push(src, `${categoryLabel} product photo ${idx + 1} — custom packaging sample`);
  });

  push(card.image, `${categoryLabel} — custom packaging hero image`, result.length === 0);

  return result;
}

export default function CategoryPageHero({ categorySlug }: Props) {
  const card = useMemo(
    () => HOME_CARDS.find((c) => c.category === categorySlug) ?? HOME_CARDS[0],
    [categorySlug],
  );

  const images = useMemo(() => {
    const bannerImages =
      (categorySlug ? getCategoryPageConfig(categorySlug)?.bannerImages : undefined)?.filter(Boolean) ?? [];
    return buildCategoryHeroImages(card, bannerImages);
  }, [card, categorySlug]);

  const title = card?.heroTitle ?? `Custom ${card?.title ?? "Packaging"}`;
  const description =
    card?.heroDescription ||
    "Premium custom packaging solutions tailored to your category with reliable production quality, flexible finishes, and fast turnaround.";

  return (
    <PageHero
      eyebrow={card?.title ?? "Packaging"}
      title={title}
      titleHighlight={card?.heroHighlight}
      description={description}
      feature={
        card?.heroFeature ??
        `${card?.title ?? "Packaging"} with structures, finishes, and production options built for retail and e-commerce growth.`
      }
      primaryCta={{ label: card?.heroCtaText ?? "Get a Free Quote", href: "/quote" }}
      secondaryCta={{ label: "Free packaging audit", href: "/audit" }}
      images={images}
      sliderAutoplayDelay={5000}
    />
  );
}
