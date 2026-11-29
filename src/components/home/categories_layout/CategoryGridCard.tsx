import Image from "next/image";
import Link from "next/link";

import type { CategoryLayoutItem } from "./categoriesLayoutData";
import { CategoryIcon } from "./CategoryIcon";

type Props = {
  item: CategoryLayoutItem;
};

export default function CategoryGridCard({ item }: Props) {
  const href = `/category/${item.slug}`;
  const imageSrc = item.images[0];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8dcc8] bg-white shadow-[0_6px_24px_rgba(19,47,43,0.07)]">
      <Link
        href={href}
        className="group flex min-h-0 flex-1 flex-col transition-colors hover:bg-[#faf8f4]"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#f5f2eb]">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={`${item.title} - custom packaging`}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 25vw"
              quality={75}
              loading="lazy"
              className="object-cover"
            />
          ) : null}
        </div>

        <div className="flex items-center gap-2.5 px-3 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          <CategoryIcon type={item.icon} />
          <h3 className="min-w-0 flex-1 font-[family-name:var(--font-playfair)] text-[14px] font-bold leading-tight text-[#1a2e28] sm:text-base">
            {item.title}
          </h3>
          <span className="relative shrink-0">
            <span
              className="pointer-events-none absolute bottom-[calc(100%+8px)] right-0 z-10 whitespace-nowrap rounded-md bg-[#132f2b] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-200 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100"
              role="tooltip"
            >
              View More...
              <span
                className="absolute -bottom-1 right-3 h-2 w-2 rotate-45 bg-[#132f2b]"
                aria-hidden
              />
            </span>
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#c5a059]/50 text-[#1a2e28] transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-[#c5a059] group-hover:bg-[#c5a059] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(197,160,89,0.35)]"
              aria-hidden
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
          <span className="sr-only">View More...</span>
        </div>
      </Link>
    </article>
  );
}
