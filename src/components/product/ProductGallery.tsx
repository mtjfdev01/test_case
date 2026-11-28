"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  alt: string;
};

export default function ProductGallery({ images, alt }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (images.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Main image — keep all views mounted so switching is instant */}
      <div className="relative aspect-square w-full max-h-[62vh] overflow-hidden rounded-2xl bg-white">
        {images.map((src, idx) => (
          <Image
            key={src}
            src={src}
            alt={`${alt} — view ${idx + 1}`}
            fill
            className={`object-contain p-4 transition-opacity duration-150 ${
              idx === activeIdx ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={idx === 0}
            loading="eager"
          />
        ))}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors sm:h-[4.5rem] sm:w-[4.5rem] ${
                idx === activeIdx
                  ? "border-[#103a2a] opacity-100 shadow-md"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${alt} thumbnail ${idx + 1}`}
                fill
                className="object-contain p-2"
                sizes="(max-width: 640px) 20vw, 80px"
                loading="eager"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
