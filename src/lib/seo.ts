import type { Metadata } from "next";
import { HOME_CARDS } from "@/data/homeCards";
import {
  getCategoryPageConfig,
  getCategorySlugForProduct,
  getSitemapFeaturedProductSlugs,
} from "@/data/categoryPages";

export function siteOrigin(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "").trim();
  return fromEnv || "https://www.brandsface.com";
}

function encodeAssetPath(src: string): string {
  if (!src.startsWith("/")) return src;
  let decoded = src;
  try {
    decoded = decodeURI(src);
  } catch {
    // ignore
  }
  return (
    "/" +
    decoded
      .slice(1)
      .split("/")
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join("/")
  );
}

function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const origin = siteOrigin();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${encodeAssetPath(normalized)}`;
}

type SeoCopy = {
  title: string;
  description: string;
  keywords?: string[];
};

/** USA is the market we serve — do not imply a US factory. */
const SERVING_USA = "Custom packaging company serving brands across the USA";

const ABOUT_SEO: SeoCopy = {
  title: "About Brandsface | Custom Packaging Company Serving the USA",
  description:
    "About Brandsface — a custom packaging company serving brands across the USA. We design and produce custom boxes, rigid boxes, pouches, carry bags, and labels with an audit-first process.",
  keywords: [
    "about Brandsface",
    "custom packaging company USA",
    "custom packaging manufacturer",
    "custom box manufacturer",
    "packaging company serving USA brands",
    "custom rigid boxes",
    "custom printed packaging",
  ],
};

const HOME_SEO: SeoCopy = {
  title: "Custom Printed Boxes & Packaging for US Brands | Brandsface",
  description:
    "Get custom printed boxes and packaging for your US business. Explore folding cartons, rigid boxes, corrugated boxes, kraft boxes, carry bags, and pouches.",
  keywords: [
    "best packaging company in USA",
    "packaging company USA",
    "custom packaging company USA",
    "custom packaging manufacturer",
    "custom box manufacturer USA",
    "custom box maker USA",
    "packaging box manufacturer",
    "best custom packaging company in USA",
    "custom packaging boxes manufacturer",
    "custom printed box manufacturer",
    "custom boxes for brands",
    "premium packaging manufacturer",
    "custom packaging supplier USA",
  ],
};

const CATEGORY_SEO: Record<string, SeoCopy> = {
  "christmas-packaging": {
    title: "Custom Christmas Packaging | Boxes, Bags & Wrap | Brandsface",
    description:
      "Custom Christmas gift bags, wrapping paper, bakery and chocolate boxes with your logo. Colour-matched sets for retail and corporate gifting.",
    keywords: [
      "custom Christmas packaging",
      "Christmas gift boxes",
      "Christmas gift bags",
      "custom packaging company USA",
    ],
  },
  "art-card-boxes": {
    title: "Custom Folding Cartons | Printed Product Boxes | Brandsface",
    description:
      "Custom folding cartons with premium print and finishing on art card board. Custom printed product boxes and retail cartons from a custom box maker serving brands across the USA.",
    keywords: [
      "custom folding cartons",
      "folding carton packaging",
      "custom art card boxes",
      "art card packaging",
      "custom printed boxes",
      "custom box manufacturer",
      "product box manufacturer",
      "custom retail packaging boxes",
    ],
  },
  "rigid-boxes": {
    title: "Custom Rigid Boxes | Luxury Rigid Box Manufacturer | Brandsface",
    description:
      "Custom rigid boxes for premium brands. Luxury rigid boxes, magnetic gift boxes, and custom rigid packaging for beauty and skincare products.",
    keywords: [
      "custom rigid boxes",
      "rigid box manufacturer",
      "rigid box maker",
      "luxury rigid box manufacturer",
      "magnetic rigid box manufacturer",
      "custom rigid gift box manufacturer",
    ],
  },
  "corrugated-boxes": {
    title: "Custom Corrugated Boxes | Shipping Mailers | Brandsface",
    description:
      "Custom corrugated boxes for shipping, mailers, and retail. A packaging box manufacturer serving brands across the USA with durable printed cartons.",
    keywords: [
      "custom corrugated boxes",
      "corrugated shipping boxes",
      "packaging box manufacturer",
      "custom box manufacturer USA",
    ],
  },
  "custom-pouches": {
    title: "Custom Pouches | Printed Flexible Packaging | Brandsface",
    description:
      `${SERVING_USA}. Custom pouches, zip packs, and printed flexible packaging for retail and growing brands.`,
    keywords: [
      "custom pouches",
      "custom printed pouches",
      "stand up pouches",
      "flexible packaging manufacturer",
    ],
  },
  "carry-bags": {
    title: "Custom Carry Bags | Paper Shopping Bags | Brandsface",
    description:
      `${SERVING_USA}. Custom carry bags, paper shopping bags, kraft bags, and branded retail bags for checkout and gifting.`,
    keywords: [
      "custom carry bags",
      "paper shopping bags",
      "custom gift bags",
      "kraft carry bags",
      "branded retail bags",
    ],
  },
  "kraft-boxes": {
    title: "Custom Kraft Boxes | Eco Packaging | Brandsface",
    description:
      "Custom kraft boxes and eco packaging from a custom box maker serving brands across the USA. Printed kraft cartons, mailers, and gift boxes.",
    keywords: [
      "custom kraft boxes",
      "kraft packaging boxes",
      "eco packaging boxes",
      "custom packaging boxes manufacturer",
    ],
  },
  "labels-and-tags": {
    title: "Custom Labels & Tags | Hang Tags & Seals | Brandsface",
    description:
      `${SERVING_USA}. Custom labels and tags, hang tags, product labels, and seals for retail packaging and branded unboxing.`,
    keywords: [
      "custom labels and tags",
      "custom hang tags",
      "product labels",
      "custom printed packaging",
    ],
  },
};

const PRODUCT_SEO: Record<string, SeoCopy> = {
  "custom-christmas-gift-bags": {
    title: "Custom Christmas Gift Bags | Brandsface",
    description:
      "Custom Christmas gift bags from a custom packaging company serving brands across the USA. Festive retail bags, branded handles, and holiday gift packs.",
  },
  "custom-christmas-gift-boxes": {
    title: "Custom Christmas Gift Boxes | Brandsface",
    description:
      "Custom Christmas gift boxes from a custom box manufacturer serving brands across the USA. Holiday gift boxes for retail, hampers, and corporate gifting.",
  },
  "custom-christmas-wrapping-paper": {
    title: "Custom Christmas Wrapping Paper | Brandsface",
    description:
      "Custom Christmas wrapping paper and festive gift wrap from Brandsface, a custom packaging company serving brands across the USA.",
  },
  "christmas-sweet-boxes": {
    title: "Christmas Sweet Boxes | Brandsface",
    description:
      "Christmas sweet boxes and candy cartons from a custom box maker serving brands across the USA. Holiday treat packaging for retail and gifting.",
  },
  "christmas-art-card-boxes": {
    title: "Christmas Folding Cartons | Brandsface",
    description:
      "Christmas folding cartons on art card board with custom print and foil. Custom printed boxes for seasonal brands serving the USA market.",
  },
  "christmas-bakery-boxes": {
    title: "Christmas Bakery Boxes | Brandsface",
    description:
      "Christmas bakery boxes for cookies, cakes, and festive gifts. Custom product boxes from a packaging company serving brands across the USA.",
  },
  "christmas-chocolate-boxes": {
    title: "Christmas Chocolate Boxes | Brandsface",
    description:
      "Christmas chocolate boxes and luxury holiday confectionery packs. Custom printed packaging for chocolates, sweets, and festive gifts across the USA.",
  },
  "custom-christmas-gift-tags": {
    title: "Custom Christmas Gift Tags | Brandsface",
    description:
      "Custom Christmas gift tags and festive hang tags from Brandsface. Custom packaging company serving brands across the USA.",
  },
  "christmas-stickers-and-seals": {
    title: "Christmas Stickers and Seals | Brandsface",
    description:
      "Christmas stickers, envelope seals, and holiday closure labels. Custom printed packaging details for brands across the USA.",
  },
};

function categoryShareFallback(title: string): string {
  return `${SERVING_USA}. Custom ${title.toLowerCase()} — custom boxes, printed packaging, and box manufacturing for growing brands.`;
}

function productShareFallback(productTitle: string, categorySlug?: string): string {
  if (categorySlug === "christmas-packaging") {
    return `${productTitle} — custom Christmas packaging from Brandsface, a custom packaging company serving brands across the USA.`;
  }
  if (categorySlug === "rigid-boxes") {
    return `${productTitle} — custom rigid box packaging from a rigid box manufacturer & maker serving premium brands across the USA.`;
  }
  if (categorySlug === "art-card-boxes") {
    return `${productTitle} — custom printed boxes from a custom box manufacturer for brands across the USA.`;
  }
  const category = HOME_CARDS.find((c) => c.category === categorySlug);
  const label = category?.title ?? "custom packaging";
  return `${productTitle} — ${label.toLowerCase()} from Brandsface, a custom packaging company serving brands across the USA.`;
}

export function shareDescriptionForCategory(categorySlug: string, fallbackTitle?: string): string {
  return CATEGORY_SEO[categorySlug]?.description ?? categoryShareFallback(fallbackTitle || "packaging");
}

export function shareDescriptionForProduct(slug: string, productTitle: string): string {
  if (PRODUCT_SEO[slug]?.description) return PRODUCT_SEO[slug].description;
  const categorySlug = getCategorySlugForProduct(slug);
  return productShareFallback(productTitle, categorySlug);
}

type ShareCard = {
  title: string;
  description: string;
  url: string;
  image?: string;
  keywords?: string[];
};

function toMetadata(card: ShareCard): Metadata {
  const images = card.image
    ? [
        {
          url: absoluteUrl(card.image),
          alt: card.title,
          width: 1200,
          height: 630,
        },
      ]
    : undefined;

  return {
    title: card.title,
    description: card.description,
    alternates: { canonical: card.url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Brandsface",
      title: card.title,
      description: card.description,
      url: card.url,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: card.title,
      description: card.description,
      images: images?.map((img) => img.url),
      creator: "@Brandsface",
      site: "@Brandsface",
    },
  };
}

export function homeShareMetadata(): Metadata {
  return toMetadata({
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    url: absoluteUrl("/"),
    image: "/assets/images/logos/logo_x.png",
    keywords: HOME_SEO.keywords,
  });
}

export function aboutShareMetadata(): Metadata {
  return toMetadata({
    title: ABOUT_SEO.title,
    description: ABOUT_SEO.description,
    url: absoluteUrl("/about"),
    image: "/assets/images/pages/about/about_hero.png",
    keywords: ABOUT_SEO.keywords,
  });
}

const THANK_YOU_SEO: SeoCopy = {
  title: "Thank You for Your Packaging Quote Request | Brandsface",
  description:
    "Your custom packaging quote request was received. See next steps, response times, and explore folding cartons, rigid boxes, and Christmas packaging from Brandsface — serving brands across the USA.",
  keywords: [
    "packaging quote confirmation",
    "custom packaging quote",
    "request packaging quote USA",
    "custom box quote",
    "folding carton quote",
    "rigid box quote",
    "custom packaging company USA",
  ],
};

export function thankYouShareMetadata(): Metadata {
  return {
    ...toMetadata({
      title: THANK_YOU_SEO.title,
      description: THANK_YOU_SEO.description,
      url: absoluteUrl("/thank-you"),
      image: "/assets/images/home_hero/v3-desktop-folding.webp",
    }),
    robots: { index: false, follow: false },
  };
}

export function quoteShareMetadata(): Metadata {
  return toMetadata({
    title: "Get a Custom Packaging Quote | Brandsface",
    description:
      "Request a custom packaging quote from Brandsface. Fast turnaround on custom boxes, rigid boxes, folding cartons, and printed packaging for USA brands.",
    url: absoluteUrl("/quote"),
    image: "/assets/images/home_hero/v3-desktop-folding.webp",
  });
}

export function catalogShareMetadata(): Metadata {
  return toMetadata({
    title: "Custom Packaging Catalog | Boxes, Bags & Pouches | Brandsface",
    description:
      "Explore Brandsface's custom packaging catalog: folding cartons, luxury rigid boxes, corrugated shipping mailers, pouches, and kraft retail packaging.",
    url: absoluteUrl("/catalog"),
    image: "/assets/images/home_hero/v3-desktop-collection.webp",
  });
}

export function auditShareMetadata(): Metadata {
  return toMetadata({
    title: "Free Packaging Audit | Structural & Cost Review | Brandsface",
    description:
      "Request a free packaging audit from Brandsface. We analyze your box structure, materials, unboxing experience, and shipping efficiency for USA brands.",
    url: absoluteUrl("/audit"),
    image: "/assets/images/pages/about/values-strategy.png",
  });
}

export function supportShareMetadata(): Metadata {
  return toMetadata({
    title: "Customer Support & Project Help | Brandsface",
    description:
      "Get in touch with Brandsface support for quote updates, dieline templates, artwork requirements, or order tracking.",
    url: absoluteUrl("/support"),
    image: "/assets/images/hero_main.png",
  });
}

export function legalDocShareMetadata(path: string, title: string, description: string): Metadata {
  return {
    ...toMetadata({
      title: `${title} | Brandsface`,
      description,
      url: absoluteUrl(path),
    }),
    robots: { index: false, follow: true },
  };
}

export function categoryShareMetadata(categorySlug: string): Metadata {
  const card = HOME_CARDS.find((c) => c.category === categorySlug);
  const cfg = getCategoryPageConfig(categorySlug);
  const seo = CATEGORY_SEO[categorySlug];
  const heading = card?.heroTitle ?? card?.title ?? "Category";
  const title = seo?.title ?? `${heading} | Brandsface`;
  const url = absoluteUrl(`/category/${categorySlug}`);
  return toMetadata({
    title,
    description: shareDescriptionForCategory(categorySlug, heading),
    url,
    image: cfg?.cardImage || card?.image,
    keywords: seo?.keywords,
  });
}

export function productShareMetadata(
  slug: string,
  product: { title: string; description: string; images?: string[] },
): Metadata {
  const title = PRODUCT_SEO[slug]?.title ?? `${product.title} | Brandsface`;
  const url = absoluteUrl(`/products/${encodeURIComponent(slug)}`);
  const categorySlug = getCategorySlugForProduct(slug);
  const cfg = categorySlug ? getCategoryPageConfig(categorySlug) : undefined;
  const teaser = cfg?.products.find((p) => p.slug === slug);
  const image = product.images?.[0] || teaser?.cardImage || cfg?.cardImage;
  return {
    ...toMetadata({
      title,
      description: shareDescriptionForProduct(slug, product.title),
      url,
      image,
      keywords: categorySlug ? CATEGORY_SEO[categorySlug]?.keywords : undefined,
    }),
    robots: { index: true, follow: true },
  };
}

export function faqPageJsonLd(
  url: string,
  name: string,
  faqs: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    name,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function organizationAndLocalBusinessJsonLd() {
  const origin = siteOrigin();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${origin}/#organization`,
        name: "Brandsface",
        url: origin,
        logo: {
          "@type": "ImageObject",
          url: `${origin}/assets/images/logos/logo.png`,
          width: 228,
          height: 48,
        },
        image: `${origin}/assets/images/home_hero/v3-desktop-folding.webp`,
        description:
          "Custom packaging company serving brands across the USA with custom boxes, rigid boxes, folding cartons, pouches, and printed packaging.",
        telephone: "+92 300 0337680",
        email: "info@Brandsface.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Nazimabad",
          addressLocality: "Karachi",
          addressCountry: "PK",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+1 603 825 0565",
            contactType: "customer service",
            areaServed: "US",
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+92 300 0337680",
            contactType: "sales",
            areaServed: ["US", "PK"],
            availableLanguage: ["English", "Urdu"],
          },
        ],
        sameAs: [
          "https://www.facebook.com/brandsface",
          "https://www.instagram.com/brands.face",
          "https://www.tiktok.com/@Brandsface",
          "https://www.linkedin.com/company/brands-face/",
          "https://www.youtube.com/@brandsface",
        ],
        priceRange: "$$",
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: "Brandsface",
        description: "Custom packaging company serving brands across the USA.",
        publisher: {
          "@id": `${origin}/#organization`,
        },
      },
    ],
  };
}

export function breadcrumbListJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Product schema without Offer price or AggregateRating (only real data). */
export function productJsonLd(product: {
  name: string;
  description: string;
  url: string;
  image?: string | string[];
  categoryName?: string;
  sku?: string;
}) {
  const images = product.image
    ? (Array.isArray(product.image) ? product.image : [product.image]).map((src) => absoluteUrl(src))
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    url: product.url,
    sku: product.sku,
    image: images,
    brand: {
      "@type": "Brand",
      name: "Brandsface",
    },
    category: product.categoryName,
    manufacturer: {
      "@type": "Organization",
      name: "Brandsface",
      url: siteOrigin(),
    },
  };
}
