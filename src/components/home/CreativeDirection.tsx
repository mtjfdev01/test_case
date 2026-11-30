"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const CARDS = [
  {
    image:
      "/assets/images/categories/Pouches/Pouches/Core Product Pages/Stand Up Pouches/download (5).jpg",
    color: "#c4a265",
  },
  {
    image:
      "/assets/images/categories/Pouches/Pouches/Premium  Variation Pages/Printed Pouches/All Products.jpg",
    color: "#8b6f47",
  },
  {
    image:
      "/assets/images/categories/Pouches/Pouches/Use-Case Based Pages/Cosmetic Pouches/Free Cosmetic Refill Pouch Mockups PSD.jpg",
    color: "#5a7a5a",
  },
  {
    image:
      "/assets/images/categories/Pouches/Pouches/Core Product Pages/Flat Pouches/BeautyPro Masks.jpg",
    color: "#a0522d",
  },
  {
    image:
      "/assets/images/categories/Pouches/Pouches/Core Product Pages/Spout Pouches/SearchSystem™.jpg",
    color: "#d4a0a0",
  },
  {
    image:
      "/assets/images/categories/Corrugated Boxes/Core Product Pages/Corrugated Partition Box/core_products_second.jpg",
    color: "#c87941",
  },
  {
    image:
      "/assets/images/categories/Corrugated Boxes/Core Product Pages/One Piece Folder Corrugated Box/core_products_first.jpg",
    color: "#7a6a4a",
  },
  {
    image:
      "/assets/images/categories/Corrugated Boxes/Premium  Variation Pages/Custom Printed Corrugated Boxes/premium_variations_first.jpg",
    color: "#4a6b5a",
  },
  {
    image:
      "/assets/images/categories/RIGID BOX Category/Premium Variation Pages/Divider Insert Rigid Boxes/Custom Rigid Boxes _ Premium Packaging for Luxury Products.jpg",
    color: "#8b5a3c",
  },
  {
    image:
      "/assets/images/categories/RIGID BOX Category/Premium Variation Pages/Divider Insert Rigid Boxes/Justessence Perfume on Packaging of the World….jpg",
    color: "#9a6b6b",
  },
];

const ENTER_MS = 900;
const HOLD_MS = 700;
const EXIT_MS = 800;
const CYCLE_MS = ENTER_MS + HOLD_MS + EXIT_MS;

const CARD_W = 240;
const CARD_H = 340;
const PAD = 24;

interface AnimCard {
  card: (typeof CARDS)[0];
  entryX: number;
  entryY: number;
  entryRot: number;
  holdX: number;
  holdY: number;
  holdRot: number;
  exitX: number;
  exitY: number;
  exitRot: number;
}

interface Zone { xMin: number; xMax: number; yMin: number; yMax: number }

function randRange(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function getHoldZones(vw: number, vh: number): Zone[] {
  const halfW = vw / 2 - CARD_W / 2 - PAD;
  const halfH = vh / 2 - CARD_H / 2 - PAD;

  const safeMinX = Math.min(halfW * 0.42, 200);
  const safeMinY = Math.min(halfH * 0.35, 120);

  return [
    { xMin: -halfW,    xMax: -safeMinX, yMin: -halfH,    yMax: -safeMinY }, // top-left
    { xMin:  safeMinX, xMax:  halfW,    yMin: -halfH,    yMax: -safeMinY }, // top-right
    { xMin: -halfW,    xMax: -safeMinX, yMin:  safeMinY, yMax:  halfH    }, // bottom-left
    { xMin:  safeMinX, xMax:  halfW,    yMin:  safeMinY, yMax:  halfH    }, // bottom-right
    { xMin: -safeMinX, xMax:  safeMinX, yMin: -halfH,    yMax: -safeMinY }, // top-center
    { xMin: -safeMinX, xMax:  safeMinX, yMin:  safeMinY, yMax:  halfH    }, // bottom-center
    { xMin: -halfW,    xMax: -safeMinX, yMin: -safeMinY, yMax:  safeMinY }, // mid-left
    { xMin:  safeMinX, xMax:  halfW,    yMin: -safeMinY, yMax:  safeMinY }, // mid-right
  ];
}

function pickUnique<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function buildGroup(startIdx: number, vw: number, vh: number): { group: AnimCard[]; nextIdx: number } {
  const isMobile = vw < 768;
  const count = isMobile ? 1 : Math.random() > 0.5 ? 3 : 2;
  const group: AnimCard[] = [];
  const zones = pickUnique(getHoldZones(vw, vh), count);

  for (let i = 0; i < count; i++) {
    const card = CARDS[(startIdx + i) % CARDS.length];

    const eAngle = Math.random() * Math.PI * 2;
    const eDist = 280 + Math.random() * 220;

    const xAngle = Math.random() * Math.PI * 2;
    const xDist = 320 + Math.random() * 280;

    const z = zones[i];

    group.push({
      card,
      entryX: Math.cos(eAngle) * eDist,
      entryY: Math.sin(eAngle) * eDist,
      entryRot: (Math.random() - 0.5) * 40,
      holdX: randRange(z.xMin, z.xMax),
      holdY: randRange(z.yMin, z.yMax),
      holdRot: (Math.random() - 0.5) * 16,
      exitX: Math.cos(xAngle) * xDist,
      exitY: Math.sin(xAngle) * xDist,
      exitRot: (Math.random() - 0.5) * 60,
    });
  }

  return { group, nextIdx: (startIdx + count) % CARDS.length };
}

export default function CreativeDirection() {
  const idxRef = useRef(0);
  const sizeRef = useRef({ w: 1200, h: 800 });
  const sectionRef = useRef<HTMLElement>(null);
  const [cycle, setCycle] = useState(0);
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");
  const [group, setGroup] = useState<AnimCard[]>([]);
  const [ready, setReady] = useState(false);
  const [contentPhase, setContentPhase] = useState<"before" | "in" | "after">("before");

  useEffect(() => {
    const update = () => { sizeRef.current = { w: window.innerWidth, h: window.innerHeight }; };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const advance = useCallback(() => {
    const { w, h } = sizeRef.current;
    const { group: g, nextIdx } = buildGroup(idxRef.current, w, h);
    idxRef.current = nextIdx;
    setGroup(g);
  }, []);

  useEffect(() => {
    advance();
  }, [cycle, advance]);

  useEffect(() => {
    setPhase("enter");
    setReady(false);
    const t1 = setTimeout(() => setPhase("hold"), ENTER_MS);
    const t2 = setTimeout(() => setPhase("exit"), ENTER_MS + HOLD_MS);
    const t3 = setTimeout(() => setCycle((c) => c + 1), CYCLE_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [cycle]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [cycle]);

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > vh * 0.75) {
        setContentPhase("before");
      } else if (rect.bottom < vh * 0.25) {
        setContentPhase("after");
      } else {
        setContentPhase("in");
      }
    };

    const boot = setTimeout(update, 120);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(boot);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const cardStyle = (ac: AnimCard): React.CSSProperties => {
    const enterT = `transform ${ENTER_MS}ms cubic-bezier(0.16,1,0.3,1), opacity ${ENTER_MS * 0.6}ms ease`;
    const exitT = `transform ${EXIT_MS}ms cubic-bezier(0.4,0,0.2,1), opacity ${EXIT_MS * 0.7}ms ease`;

    if (phase === "enter" && !ready) {
      return {
        transform: `translate(${ac.entryX}px, ${ac.entryY}px) scale(0.25) rotate(${ac.entryRot}deg)`,
        opacity: 0,
        transition: "none",
      };
    }
    if (phase === "enter" || phase === "hold") {
      return {
        transform: `translate(${ac.holdX}px, ${ac.holdY}px) scale(1) rotate(${ac.holdRot}deg)`,
        opacity: 0.75,
        transition: enterT,
      };
    }
    return {
      transform: `translate(${ac.exitX}px, ${ac.exitY}px) scale(0.5) rotate(${ac.exitRot}deg)`,
      opacity: 0,
      transition: exitT,
    };
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full min-h-[min(52svh,520px)] items-center justify-center overflow-hidden bg-[var(--dark-primary-green)] sm:min-h-[min(60svh,640px)]"
    >
      {/* ── Animated card group ── */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        {group.map((ac, i) => (
          <div key={`${cycle}-${i}`} className="absolute" style={cardStyle(ac)}>
            <div className="relative w-[160px] h-[226px] overflow-hidden rounded-2xl opacity-90 sm:w-[200px] sm:h-[283px] lg:w-[240px] lg:h-[340px]">
              <Image
                src={ac.card.image}
                alt="Custom packaging sample"
                fill
                className="object-contain"
                sizes="180px"
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Central text content ── */}
      <div
        className="relative z-20 flex w-full flex-col items-center justify-center px-6 pt-12 pb-10 text-center sm:pt-14 sm:pb-20 md:pt-16 md:pb-24"
        style={{
          opacity: contentPhase === "in" ? 1 : 0,
          transform:
            contentPhase === "in"
              ? "translateY(0px) scale(1)"
              : contentPhase === "before"
                ? "translateY(120px) scale(0.92)"
                : "translateY(-120px) scale(0.82)",
          transition: "transform 1.7s cubic-bezier(0.16,1,0.3,1), opacity 1.3s ease",
        }}
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-light-green/25 bg-light-green/10 px-3 py-1 text-[10px] font-semibold text-light-green shadow-lg sm:text-xs">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          Packaging + Perception Alignment
        </div>

        <h2 className="max-w-3xl text-xl font-black uppercase leading-[1.1] tracking-tight text-light-green sm:text-2xl md:text-3xl lg:text-4xl">
          Strategic Packaging{" "}
          <span className="relative inline">
            <span className="relative z-10">That Builds Stronger Brands</span>
            <span className="absolute -z-0 bottom-[0.05em] left-0 h-[0.3em] w-full rounded-sm bg-light-green/35" />
          </span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white sm:mt-5 sm:text-base">
          We audit what your packaging is communicating, identify the gaps, and redesign it to elevate perception, strengthen shelf presence, and support real business growth.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/audit" className="primary_btn">
            Start Your Audit
            <span className="primary_btn__icon">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
