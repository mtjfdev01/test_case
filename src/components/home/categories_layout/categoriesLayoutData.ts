import { HOME_CARDS } from "@/data/homeCards";

export type CategoryLayoutIcon =
  | "rigid"
  | "corrugated"
  | "pouch"
  | "bag"
  | "kraft"
  | "label"
  | "artcard"
  | "christmas";

export type CategoryLayoutItem = {
  title: string;
  slug: string;
  description: string;
  icon: CategoryLayoutIcon;
  images: string[];
};

type CategoryDisplayConfig = {
  title?: string;
  description: string;
  /** Homepage grid uses the first image only */
  images: string[];
};

const ICON_BY_SLUG: Record<string, CategoryLayoutIcon> = {
  "rigid-boxes": "rigid",
  "corrugated-boxes": "corrugated",
  "custom-pouches": "pouch",
  "carry-bags": "bag",
  "kraft-boxes": "kraft",
  "labels-and-tags": "label",
  "art-card-boxes": "artcard",
  "christmas-packaging": "christmas",
};

/** Edit copy and slider image paths here. */
const DISPLAY: Record<string, CategoryDisplayConfig> = {
  "rigid-boxes": {
    description: "Custom rigid boxes for luxury products, magnetic closures, and premium gift packaging.",
    images: [
      "/assets/images/categories/categories_layout/rigid_box/rigid_cat_main (1).png",
      "/assets/images/categories/categories_layout/rigid_box/rigid_cat_main (2).png",
      "/assets/images/categories/categories_layout/rigid_box/rigid_cat_main (3).png",
      "/assets/images/categories/categories_layout/rigid_box/rigid_cat_main (4).png",
    ],
  },
  "corrugated-boxes": {
    description: "Custom corrugated boxes for shipping, mailers, and durable branded cartons.",
    images: [
      "/assets/images/categories/categories_layout/corrugrated/corrugrated (1).png",
      "/assets/images/categories/categories_layout/corrugrated/corrugrated (2).png",
      "/assets/images/categories/categories_layout/corrugrated/corrugrated (3).png",
      "/assets/images/categories/categories_layout/corrugrated/corrugrated (4).png",
    ],
  },
  "custom-pouches": {
    description: "Custom pouches with stand-up, zipper, and printed flexible packaging options.",
    images: [
      "/assets/images/categories/categories_layout/pouches/elegant_pouch_packaging_arrangement.png",
      "/assets/images/categories/categories_layout/pouches/elegant_pouch_packaging_arrangement (2).png",
    ],
  },
  "carry-bags": {
    description: "Custom paper shopping bags, kraft carry bags, and luxury retail bags with branded handles.",
    images: [
      "/assets/images/categories/categories_layout/shopping_bags/shopping_bags (1).png",
      "/assets/images/categories/categories_layout/shopping_bags/shopping_bags (2).png",
      "/assets/images/categories/categories_layout/shopping_bags/shopping_bags (3).png",
    ],
  },
  "kraft-boxes": {
    description: "Custom kraft boxes with natural texture and eco-friendly print for sustainable brands.",
    images: [
      "/assets/images/categories/categories_layout/kraft_paper/kraft_paper (1).png",
      "/assets/images/categories/categories_layout/kraft_paper/kraft_paper (2).png",
    ],
  },
  "labels-and-tags": {
    description: "Custom hang tags, product labels, and seals that keep brand identity consistent.",
    images: [
      "/assets/images/categories/categories_layout/Labels & Stickers/label_stickers (1).webp",
      "/assets/images/categories/categories_layout/Labels & Stickers/label_stickers (2).webp",
      "/assets/images/categories/categories_layout/Labels & Stickers/label_stickers (3).webp",
    ],
  },
  "art-card-boxes": {
    description: "Custom folding cartons on art card board with vibrant print, coated stocks, and retail-ready finishing.",
    images: [
      "/assets/images/categories/categories_layout/art_card/art_card (1).webp",
      "/assets/images/categories/categories_layout/art_card/art_card (2).webp",
      "/assets/images/categories/categories_layout/art_card/art_card (3).webp",
    ],
  },
  "christmas-packaging": {
    title: "Christmas Packaging",
    description: "Custom Christmas gift bags, wrapping paper, sweet and bakery boxes, tags, and seals for the holiday season.",
    images: [
      "/assets/images/categories/christmas/christmas_sweet_box.png",
      "/assets/images/categories/christmas/christmas_gift_bag.png",
      "/assets/images/categories/christmas/christmas (4).png",
      "/assets/images/categories/christmas/christmas-wrapping-paper.jpg",
    ],
  },
};

const CATEGORY_ORDER = [
  "christmas-packaging",
  "art-card-boxes",
  "corrugated-boxes",
  "custom-pouches",
  "carry-bags",
  "kraft-boxes",
  "labels-and-tags",
  "rigid-boxes",
] as const;

function homeCardForSlug(slug: string) {
  return HOME_CARDS.find((c) => c.category === slug);
}

function resolveImages(paths: string[], fallbackImage?: string): string[] {
  const first = paths.map((p) => p.trim()).filter(Boolean)[0];
  if (first) return [first];
  if (fallbackImage) return [fallbackImage];
  return [];
}

export const CATEGORY_LAYOUT_ITEMS: CategoryLayoutItem[] = CATEGORY_ORDER.map((slug) => {
  const meta = DISPLAY[slug];
  const card = homeCardForSlug(slug);

  if (!meta) {
    throw new Error(`categories_layout: missing DISPLAY config for "${slug}"`);
  }

  return {
    title: meta.title ?? card?.title ?? slug,
    slug,
    description: meta.description,
    icon: ICON_BY_SLUG[slug] ?? "rigid",
    images: resolveImages(meta.images, card?.image),
  };
});
