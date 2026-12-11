"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface LineupCardItem {
  readonly slug: string;
  readonly name: string;
  readonly image: string;
  readonly positioning: string;
  readonly priceFrom: number;
  readonly badge: string;
  readonly objectPosition?: string;
}

interface LineupAccordionProps {
  cards: readonly LineupCardItem[];
}

export default function LineupAccordion({ cards }: LineupAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="mt-10">
      {/* Desktop & Tablet: Vertical-orientation side-by-side image accordion */}
      <ul
        className="hidden md:flex h-[500px] lg:h-[560px] w-full gap-3"
        aria-label="HeliosX product lineup"
      >
        {cards.map((card, idx) => {
          const isActive = activeIndex === idx;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <li
              key={card.slug}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              style={{
                flexGrow: isActive ? 3.6 : 1,
                flexBasis: "0%",
              }}
              className={`group relative h-full min-w-0 overflow-hidden rounded-[26px] border transition-[flex-grow,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isActive
                  ? "border-emerald-300/45 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.9),0_0_0_1px_rgba(110,231,183,0.16)]"
                  : "border-white/10 hover:border-white/25"
              }`}
            >
              <Link
                href={`/product/${card.slug}`}
                onClick={(e) => {
                  if (!isActive) {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-expanded={isActive}
                className="relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70"
              >
                {/* Full-bleed vertical image */}
                <Image
                  src={card.image}
                  alt={`${card.name} loupes — ${card.positioning}`}
                  fill
                  sizes="(min-width: 1024px) 45vw, 60vw"
                  className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    card.objectPosition ?? "object-center"
                  } ${
                    isActive
                      ? "scale-100 brightness-100 saturate-100"
                      : "scale-[1.08] brightness-[0.55] saturate-[0.82] group-hover:brightness-[0.68]"
                  }`}
                />

                {/* Smooth targeted dark scrims */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-85"
                  }`}
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, rgba(3,5,8,0.45) 0%, rgba(3,5,8,0.08) 38%, rgba(3,5,8,0.62) 70%, rgba(3,5,8,0.94) 100%)"
                      : "linear-gradient(180deg, rgba(3,5,8,0.58) 0%, rgba(3,5,8,0.22) 45%, rgba(3,5,8,0.88) 100%)",
                  }}
                />

                {/* Subtle top highlight edge */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                {/* COLLAPSED BLADE OVERLAY (clean vertical spine label) */}
                <div
                  aria-hidden={isActive}
                  className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-6 transition-all duration-300 ${
                    isActive
                      ? "opacity-0 scale-95"
                      : "opacity-100 scale-100 delay-150"
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-white/55">
                    {num}
                  </span>

                  <div className="flex flex-col items-center gap-4">
                    <span
                      className="text-sm font-semibold uppercase tracking-[0.24em] text-white/90 whitespace-nowrap"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      {card.name}
                    </span>
                    <span className="h-6 w-px bg-white/20" />
                    <span className="font-mono text-[11px] font-semibold text-emerald-200/90">
                      ${card.priceFrom}+
                    </span>
                  </div>
                </div>

                {/* EXPANDED CARD OVERLAY (fixed inner width prevents text reflow jitter during glide) */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between p-6 lg:p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "opacity-100 translate-y-0 delay-150"
                      : "pointer-events-none opacity-0 translate-y-3 duration-200"
                  }`}
                >
                  {/* Top meta bar */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-emerald-300/35 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200 backdrop-blur-md">
                      {card.badge}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white/70 backdrop-blur-md">
                      {num} / {String(cards.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom editorial info block (fixed min-width inside overflow-hidden avoids awkward mid-animation wrap) */}
                  <div className="w-[min(420px,100%)] min-w-[270px] space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-semibold tracking-tight text-white lg:text-3xl">
                        {card.name}
                      </h3>
                      <span className="font-mono text-base font-semibold text-emerald-300 lg:text-lg">
                        ${card.priceFrom.toLocaleString()}+
                      </span>
                    </div>

                    <p className="max-w-md text-sm leading-6 text-neutral-200/90">
                      {card.positioning}
                    </p>

                    <div className="pt-1">
                      <span className="group/btn inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black hover:shadow-[0_8px_24px_rgba(255,255,255,0.24)] active:scale-[0.97]">
                        View {card.name}
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mobile: Smooth vertical stacked accordion */}
      <ul
        className="flex flex-col gap-3 md:hidden"
        aria-label="HeliosX product lineup"
      >
        {cards.map((card, idx) => {
          const isActive = activeIndex === idx;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <li
              key={card.slug}
              className={`relative overflow-hidden rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "h-[350px] border-emerald-300/45 shadow-xl"
                  : "h-[82px] border-white/10"
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className="relative h-full w-full cursor-pointer text-left"
              >
                <Image
                  src={card.image}
                  alt={`${card.name} loupes — ${card.positioning}`}
                  fill
                  sizes="95vw"
                  className={`object-cover transition-all duration-500 ${
                    card.objectPosition ?? "object-center"
                  } ${isActive ? "scale-100 brightness-100" : "scale-105 brightness-[0.45]"}`}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, rgba(3,5,8,0.42) 0%, rgba(3,5,8,0.12) 38%, rgba(3,5,8,0.92) 100%)"
                      : "linear-gradient(90deg, rgba(3,5,8,0.88) 0%, rgba(3,5,8,0.52) 60%, rgba(3,5,8,0.75) 100%)",
                  }}
                />

                {/* Collapsed bar */}
                <div
                  className={`absolute inset-0 flex items-center justify-between px-5 transition-opacity duration-300 ${
                    isActive ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/45">{num}</span>
                    <span className="text-base font-semibold text-white">{card.name}</span>
                    <span className="rounded-full border border-white/15 bg-black/45 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
                      {card.badge}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-emerald-200">
                    ${card.priceFrom.toLocaleString()}+
                  </span>
                </div>

                {/* Expanded mobile panel */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between p-5 transition-all duration-500 ${
                    isActive
                      ? "opacity-100 translate-y-0 delay-100"
                      : "pointer-events-none opacity-0 translate-y-2"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-emerald-300/35 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-200 backdrop-blur-md">
                      {card.badge}
                    </span>
                    <span className="font-mono text-[10px] text-white/65">
                      {num} / {String(cards.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-2xl font-semibold text-white">{card.name}</h3>
                      <span className="font-mono text-base font-semibold text-emerald-300">
                        ${card.priceFrom.toLocaleString()}+
                      </span>
                    </div>
                    <p className="text-xs leading-5 text-neutral-200">{card.positioning}</p>
                    <Link
                      href={`/product/${card.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="group/btn mt-1 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black active:scale-[0.97]"
                    >
                      View {card.name}
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
