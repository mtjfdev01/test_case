import { HOME_CARDS, type HomeCard } from "@/data/homeCards";
import { categoryHubPath } from "@/lib/routes";
import { CATEGORY_PAGE_CONFIG } from "./categoryPageConfig";
import type { ProductData } from "@/components/product/ProductInfo";
import type { ProductDetailBlock } from "./productDetailLongDescription";
import { DEFAULT_PRODUCT_DETAIL_BLOCKS } from "./productDetailLongDescription";

export { CATEGORY_PAGE_CONFIG };

/**
 * ── Category & product teaser model (for `/category/[category]` → `/products/[slug]`) ──
 *
 * `CategoryPageConfig` keys / fields:
 * - `category` — URL segment; must match `HomeCard.category` (e.g. `rigid-boxes`).
 * - `cardImage` — Category thumbnail (nav cards, overlays, grids).
 * - `bannerImages` — Hero carousel backgrounds; cycles if fewer than slide count.
 * - `tabs` — Optional pill filters; each category defines its own labels/ids. Include `{ id: "all", label: "All" }` first when used.
 * - `products` — Rows in “Products related to category” → each links to PDP `/products/[slug]`.
 *
 * `CategoryProductTeaser` keys:
 * - `slug` — Product detail key (must match `PRODUCTS` in `app/products/[slug]/page.tsx` or falls back PDP).
 * - `cardImage` — Image for the product strip card.
 * - `detailImages` — Optional extra images for the product detail gallery (PDP uses `[cardImage, ...detailImages]`).
 * - `heading` — Small label above the title (e.g. “Signature”, “Shipping”).
 * - `title` — Primary line on the card.
 * - `subtitle` — Supporting description line.
 * - `tabId` — When `tabs` is set, must match a tab `id` (not `"all"`). Omitted = only visible under “All”.
 *
 * `CategoryTab`:
 * - `id` — Stable key; use `"all"` for the show-everything tab (include as first tab when using filters).
 * - `label` — Pill label text.
 */
export type CategoryTab = {
  id: string;
  label: string;
};

/** FAQ entry for category hubs and PDPs (sourced from `categoryPageConfig.ts`). */
export type CategoryFaqItem = {
  question: string;
  answer: string;
};

export type CategoryProductTeaser = {
  slug: string;
  cardImage: string;
  /** Additional gallery images for `/products/[slug]` (card uses `cardImage`). */
  detailImages?: string[];
  heading: string;
  title: string;
  subtitle: string;
  /** Assign to a filter tab `id` (exclude `all`). If missing, product shows only when “All” is selected. */
  tabId?: string;
  /**
   * Full PDP fields centralized in config.
   * Intentionally omits `quantities` + `deliveryEstimate` for now; we provide safe defaults at runtime.
   */
  pdp?: Omit<ProductData, "slug" | "images" | "quantities" | "deliveryEstimate">;
  /** Product-specific FAQs on `/products/[slug]` (merged with category FAQs). */
  faqs?: CategoryFaqItem[];
  /**
   * Long-form PDP “Product details” scroll panel blocks. Filled automatically in
   * `categoryPageConfig` via `attachCatalogDefaults` unless set explicitly.
   */
  detailBlocks?: ProductDetailBlock[];
};

export type CategoryPageConfig = {
  category: string;
  cardImage: string;
  bannerImages: string[];
  /** If set, category page shows a pill tab bar; products filter by `tabId`. Omit for legacy single-list behavior. */
  tabs?: CategoryTab[];
  products: CategoryProductTeaser[];
  /** Category hub FAQs on `/category/[category]`. */
  faqs?: CategoryFaqItem[];
};

/** PDP gallery for rigid products: category teaser `cardImage` + `detailImages`. */
export function getRigidCategoryProductImages(slug: string): string[] | undefined {
  const cfg = CATEGORY_PAGE_CONFIG.find((c) => c.category === "rigid-boxes");
  const teaser = cfg?.products.find((p) => p.slug === slug);
  if (!teaser) return undefined;
  const extras = teaser.detailImages;
  if (extras?.length) return [teaser.cardImage, ...extras];
  return [teaser.cardImage];
}

const DEFAULT_QUANTITIES: ProductData["quantities"] = [{ qty: 100, pricePerPiece: 0, total: 0 }];
const DEFAULT_DELIVERY_ESTIMATE = "Contact us for estimate";

/**
 * Centralized PDP lookup from `CATEGORY_PAGE_CONFIG`.
 * Returns `undefined` if the product doesn't have `pdp` filled yet.
 */
export function getProductFromCategoryConfig(slug: string): ProductData | undefined {
  const key = slug.trim();
  if (!key) return undefined;

  for (const cfg of CATEGORY_PAGE_CONFIG) {
    const teaser = cfg.products.find((p) => p.slug === key);
    if (!teaser?.pdp) continue;
    const images = teaser.detailImages?.length ? [teaser.cardImage, ...teaser.detailImages] : [teaser.cardImage];
    return {
      slug: key,
      ...teaser.pdp,
      images,
      quantities: DEFAULT_QUANTITIES,
      deliveryEstimate: DEFAULT_DELIVERY_ESTIMATE,
    };
  }
  return undefined;
}

/** Catalog card image for an ordered product slug (admin thumbnails). */
export function getProductCardImage(slug: string | null | undefined): string | null {
  const key = slug?.trim();
  if (!key) return null;

  for (const cfg of CATEGORY_PAGE_CONFIG) {
    const teaser = cfg.products.find((p) => p.slug === key);
    if (teaser?.cardImage) return teaser.cardImage;
  }
  return null;
}

const CONFIG_BY_CATEGORY: Record<string, CategoryPageConfig> = Object.fromEntries(
  CATEGORY_PAGE_CONFIG.map((c) => [c.category.toLowerCase(), c as CategoryPageConfig]),
);

/** Normalize any `HomeCard` entry missing from explicit config (defensive). */
function configFromHomeCard(card: HomeCard): CategoryPageConfig {
  const existing = CONFIG_BY_CATEGORY[card.category.toLowerCase()];
  if (existing) return existing;
  const slides = card.heroSlides ?? [];
  const fromSlides = slides.map((s) => s.productImage).filter(Boolean) as string[];
  const bannerImages =
    fromSlides.length > 0 ? [card.image, ...fromSlides] : [card.image, card.image];
  return {
    category: card.category,
    cardImage: card.image,
    bannerImages,
    products: [
      {
        slug: "mailer",
        cardImage: "/products/mailer.png",
        heading: "Featured",
        title: `${card.title} solutions`,
        subtitle: card.heroDescription.slice(0, 120) + (card.heroDescription.length > 120 ? "…" : ""),
      },
    ],
  };
}

export function getCategoryPageConfig(categorySlug: string): CategoryPageConfig | undefined {
  const key = categorySlug.trim().toLowerCase();
  const fromMap = CONFIG_BY_CATEGORY[key];
  if (fromMap) return fromMap;
  const card = HOME_CARDS.find((c) => c.category.toLowerCase() === key);
  return card ? configFromHomeCard(card) : undefined;
}

/** Home-card `category` segment for a catalog product slug, if defined in `CATEGORY_PAGE_CONFIG`. */
export function getCategorySlugForProduct(productSlug: string): string | undefined {
  const key = productSlug.trim();
  if (!key) return undefined;
  const cfg = CATEGORY_PAGE_CONFIG.find((c) => c.products.some((p) => p.slug === key));
  return cfg?.category;
}

export type CategoryProductBackContext = {
  href: string;
  /** Tab pill label (e.g. “Premium Variations”). */
  label: string;
  tabId: string;
  /** Home-card title for the category (e.g. “Rigid Boxes”) — used in PDP back copy. */
  categoryTitle: string;
};

/**
 * When PDP was opened with `?fromTab=…`, resolve a safe “back to category hub” link and tab label.
 * Returns undefined if the slug or tab is not part of the same configured category.
 */
export function getCategoryProductBackContext(
  productSlug: string,
  fromTabRaw: string | undefined,
): CategoryProductBackContext | undefined {
  const tabId = fromTabRaw?.trim();
  if (!tabId) return undefined;
  const category = getCategorySlugForProduct(productSlug);
  if (!category) return undefined;
  const cfg = getCategoryPageConfig(category);
  const tab = cfg?.tabs?.find((t) => t.id === tabId);
  if (!tab) return undefined;
  const card = HOME_CARDS.find((c) => c.category === category);
  const categoryTitle = card?.title ?? category;
  return {
    href: `${categoryHubPath(category)}?tab=${encodeURIComponent(tabId)}`,
    label: tab.label,
    tabId,
    categoryTitle,
  };
}

/**
 * Legacy / alternate paths → canonical hyphen slug (single SEO URL pattern).
 * Prefer next.config 301s for crawl; this keeps in-app lookups resilient.
 */
const CATEGORY_SLUG_ALIASES: Record<string, string> = {
  art_card_boxes: "art-card-boxes",
  art_card_box: "art-card-boxes",
  art_card: "art-card-boxes",
  "custom-folding-cartons": "art-card-boxes",
  "folding-cartons": "art-card-boxes",
  corrugated_boxes: "corrugated-boxes",
  "custom-corrugated-mailer-boxes": "corrugated-boxes",
  "custom-shipping-boxes": "corrugated-boxes",
  custom_pouches: "custom-pouches",
  "custom-stand-up-pouches": "custom-pouches",
  "stand-up-pouches": "custom-pouches",
  carry_bags: "carry-bags",
  "custom-paper-bags": "carry-bags",
  "custom-paper-bags-with-logo": "carry-bags",
  kraft_boxes: "kraft-boxes",
  "custom-kraft-boxes": "kraft-boxes",
  labels_and_tags: "labels-and-tags",
  labels_tags: "labels-and-tags",
  "labels-tags": "labels-and-tags",
  "custom-labels-and-tags": "labels-and-tags",
  rigid_boxes: "rigid-boxes",
  gift_boxes: "rigid-boxes",
  "gift-boxes": "rigid-boxes",
  "custom-rigid-boxes": "rigid-boxes",
  christmas_packaging: "christmas-packaging",
};

/** Canonical hyphen slug as stored in `HOME_CARDS`. */
export function resolveCategorySlug(categorySlug: string): string | undefined {
  const key = categorySlug.trim().toLowerCase();
  const aliased = CATEGORY_SLUG_ALIASES[key] ?? key.replace(/_/g, "-");
  const candidates = Array.from(new Set([key, aliased]));
  for (const candidate of candidates) {
    const match = HOME_CARDS.find((c) => c.category.toLowerCase() === candidate);
    if (match) return match.category;
  }
  return undefined;
}

export function isValidCategorySlug(categorySlug: string): boolean {
  return resolveCategorySlug(categorySlug) !== undefined;
}

export function getAllCategorySlugs(): string[] {
  return HOME_CARDS.map((c) => c.category);
}

/** Unique PDP slugs from `CATEGORY_PAGE_CONFIG` (for static params / full catalog). */
export function getAllCatalogProductSlugs(): string[] {
  const seen = new Set<string>();
  const slugs: string[] = [];
  for (const cfg of CATEGORY_PAGE_CONFIG) {
    for (const product of cfg.products) {
      const slug = product.slug?.trim();
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      slugs.push(slug);
    }
  }
  return slugs;
}

/** How many PDPs to list in the sitemap (and mark indexable) per category hub. */
/**
 * All catalog PDP slugs for crawl/index across all categories.
 */
export function getSitemapFeaturedProductSlugs(): string[] {
  return getAllCatalogProductSlugs();
}

/** Tab id that shows every product in the list. */
export const CATEGORY_TAB_ALL_ID = "all";

/**
 * Filter product teasers by selected pill tab.
 * - No `tabs` config → returns full list (unchanged behavior).
 * - `activeTabId === all` → full list.
 * - Otherwise → products whose `tabId` matches; teasers without `tabId` only appear under “All”.
 */
export function filterTeasersByTab(
  products: CategoryProductTeaser[],
  tabs: CategoryTab[] | undefined,
  activeTabId: string,
): CategoryProductTeaser[] {
  if (!tabs?.length) return products;
  if (activeTabId === CATEGORY_TAB_ALL_ID) return products;
  return products.filter((p) => p.tabId === activeTabId);
}

/** Encode each path segment so spaces (e.g. `RIGID BOX Category`) work with `next/image` for files under `public/`. */
function encodePublicPath(src: string | undefined): string {
  if (!src) return "";
  if (!src.startsWith("/")) return src;
  return (
    "/" +
    src
      .slice(1)
      .split("/")
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join("/")
  );
}

/** PDP URL with optional tab context so “back to category” can restore the active filter. */
export function productDetailHref(slug: string, fromTab?: string): string {
  const base = `/products/${slug}`;
  if (!fromTab) return base;
  return `${base}?fromTab=${encodeURIComponent(fromTab)}`;
}

export function teasersToIndustryItems(teasers: CategoryProductTeaser[], options?: { fromTab?: string }) {
  const fromTab = options?.fromTab;
  return teasers.map((p, i) => ({
    id: `${p.slug}-${i}`,
    title: `${p.title}`,
    description: p.subtitle,
    imageSrc: encodePublicPath(p.cardImage),
    href: productDetailHref(p.slug, fromTab),
  }));
}

/** Navbar mega menu: the three product filter tabs (must match `CategoryPageConfig.tabs` ids). */
export const NAV_MEGA_MENU_TAB_IDS = ["core_products", "use_case", "premium_variations"] as const;
export type NavMegaMenuTabId = (typeof NAV_MEGA_MENU_TAB_IDS)[number];

const NAV_MEGA_MENU_TAB_LABELS: Record<NavMegaMenuTabId, string> = {
  core_products: "Core",
  use_case: "Use Case Based",
  premium_variations: "Premium Variations",
};

export type NavMegaMenuProductLink = {
  slug: string;
  title: string;
  href: string;
};

export type NavMegaMenuColumn = {
  tabId: NavMegaMenuTabId;
  label: string;
  categoryHrefWithTab: string;
  /** Every product in this tab for the category (title + PDP link). */
  products: NavMegaMenuProductLink[];
};

export type NavMegaMenuCategory = {
  category: string;
  title: string;
  seeAllHref: string;
  /** Category visual for navbar mega menu (home card image). */
  megaMenuImage?: string;
  columns: NavMegaMenuColumn[];
};

/**
 * Data for the desktop “Product Categories” mega menu: each home category, three columns
 * (Core / Use case / Premium), all product titles per column.
 */
export function getNavMegaMenuCategories(): NavMegaMenuCategory[] {
  return HOME_CARDS.map((card) => {
    const cfg = getCategoryPageConfig(card.category);
    const base = `/category/${card.category}`;
    if (!cfg?.tabs?.length) {
      return {
        category: card.category,
        title: card.title,
        seeAllHref: base,
        megaMenuImage: encodePublicPath(card.image),
        columns: [],
      };
    }
    const columns: NavMegaMenuColumn[] = NAV_MEGA_MENU_TAB_IDS
      .map((tabId) => {
        const products = cfg.products
          .filter((p) => p.tabId === tabId)
          .map((p) => ({
            slug: p.slug,
            title: p.title,
            href: productDetailHref(p.slug),
          }));
        return {
          tabId,
          label: NAV_MEGA_MENU_TAB_LABELS[tabId],
          categoryHrefWithTab: `${base}?tab=${encodeURIComponent(tabId)}`,
          products,
        };
      })
      .filter((col) => col.products.length > 0);
    return {
      category: card.category,
      title: card.title,
      seeAllHref: base,
      megaMenuImage: encodePublicPath(card.image),
      columns,
    };
  });
}

/** Navbar / global search: category hub + every product teaser from resolved category config (`categoryPageConfig` + `HOME_CARDS`). */
export type NavSearchCategoryHit = {
  kind: "category";
  title: string;
  category: string;
  href: string;
};

export type NavSearchProductHit = {
  kind: "product";
  title: string;
  slug: string;
  href: string;
  categoryTitle: string;
};

export type NavSearchResult = NavSearchCategoryHit | NavSearchProductHit;

export function getCatalogSearchIndex(): NavSearchResult[] {
  const out: NavSearchResult[] = [];
  const seenProductSlugs = new Set<string>();

  for (const card of HOME_CARDS) {
    const cfg = getCategoryPageConfig(card.category);
    out.push({
      kind: "category",
      title: card.title,
      category: card.category,
      href: categoryHubPath(card.category),
    });
    if (!cfg?.products?.length) continue;
    for (const p of cfg.products) {
      if (seenProductSlugs.has(p.slug)) continue;
      seenProductSlugs.add(p.slug);
      const fromTab = p.tabId && p.tabId !== "all" ? p.tabId : undefined;
      out.push({
        kind: "product",
        title: p.title,
        slug: p.slug,
        href: productDetailHref(p.slug, fromTab),
        categoryTitle: card.title,
      });
    }
  }
  return out;
}

/** PDP “related” strip: every teaser in the same `CATEGORY_PAGE_CONFIG` block (all tabs), excluding the current slug. */
export type RelatedCategoryProduct = {
  slug: string;
  title: string;
  imageSrc: string;
};

export function getRelatedProductsInCategory(currentSlug: string): RelatedCategoryProduct[] {
  const key = currentSlug.trim();
  if (!key) return [];

  const cfg = CATEGORY_PAGE_CONFIG.find((c) => c.products.some((p) => p.slug === key));
  if (!cfg) return [];

  const seen = new Set<string>();
  const out: RelatedCategoryProduct[] = [];
  for (const p of cfg.products) {
    if (p.slug === key) continue;
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push({
      slug: p.slug,
      title: p.title,
      imageSrc: encodePublicPath(p.cardImage),
    });
  }
  return out;
}

const GENERIC_PDP_FAQS: CategoryFaqItem[] = [
  {
    question: "Can this product be resized or re-specced for my SKU?",
    answer:
      "Yes. The listing is a starting structure. Send dimensions, quantity, and the US ship-to on a quote and Brandsface will confirm board, print, and finish for your product.",
  },
  {
    question: "Do I need a dieline before I request this product?",
    answer:
      "No. A brand kit or current pack photo is enough to start. We issue a dieline after the structure is locked so artwork sits on the real blank, not a guess.",
  },
  {
    question: "Can I get a physical sample of this format first?",
    answer:
      "Yes. Structural blanks, print proofs, or finish swatches are available where the format allows so you can approve fit and color before the production run.",
  },
];

/** Category hub: FAQs attached to the resolved category config (`categoryPageConfig`). */
export function getCategoryHubFaqs(categorySlug: string): CategoryFaqItem[] {
  const cfg = getCategoryPageConfig(categorySlug);
  return cfg?.faqs?.length ? cfg.faqs : [];
}

/** PDP scroll panel: per-product detail blocks from config (unknown slug → generic default). */
export function getProductDetailBlocks(slug: string): ProductDetailBlock[] {
  const key = slug.trim();
  if (!key) return DEFAULT_PRODUCT_DETAIL_BLOCKS;

  for (const c of CATEGORY_PAGE_CONFIG) {
    const p = c.products.find((x) => x.slug === key);
    if (p?.detailBlocks?.length) return p.detailBlocks;
  }

  return DEFAULT_PRODUCT_DETAIL_BLOCKS;
}

/** PDP: product FAQs only. Category-hub FAQs stay on `/category/[slug]` so questions are not repeated on every SKU. */
export function getMergedFaqsForProductDetail(slug: string): CategoryFaqItem[] {
  const key = slug.trim();
  if (!key) return [...GENERIC_PDP_FAQS];

  for (const c of CATEGORY_PAGE_CONFIG) {
    const p = c.products.find((x) => x.slug === key);
    if (!p) continue;
    const productFaqs = p.faqs ?? [];
    return productFaqs.length > 0 ? productFaqs : [...GENERIC_PDP_FAQS];
  }

  return [...GENERIC_PDP_FAQS];
}
