"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

interface HeroDepthStageProps {
  children: React.ReactNode;
}

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

/**
 * Clean 2-layer hero parallax stage for the HeliosX homepage:
 * - Plane 1: Nano Banana clean inpainted OR background (slower zoom, deeper counter-shift)
 * - Plane 2: Subtle rear surgical-lamp rim haze separating the surgeon from the OR
 * - Plane 3: 100% untouched original surgeon + gold frame + loupes with optical DOF feather & OR light wrap
 *
 * Preserves the exact original full-viewport hero height and natural scroll transition
 * without extra pinned scroll beats, background text, or frame resizing.
 */
export default function HeroDepthStage({ children }: HeroDepthStageProps) {
  const prefersReduced = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const heroBoxRef = useRef<HTMLDivElement | null>(null);
  const bgPlaneRef = useRef<HTMLDivElement | null>(null);
  const atmoPlaneRef = useRef<HTMLDivElement | null>(null);
  const subjectPlaneRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const fgImgRef = useRef<HTMLImageElement | null>(null);

  const [bgLoaded, setBgLoaded] = useState(false);
  const [fgLoaded, setFgLoaded] = useState(false);
  const layersReady = bgLoaded && fgLoaded;

  useEffect(() => {
    if (bgImgRef.current?.complete && bgImgRef.current.naturalWidth > 0) {
      setBgLoaded(true);
    }
    if (fgImgRef.current?.complete && fgImgRef.current.naturalWidth > 0) {
      setFgLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    let targetMx = 0;
    let targetMy = 0;
    let currMx = 0;
    let currMy = 0;
    let smoothP = 0;
    let lastTs = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const box = heroBoxRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const rx = e.clientX - rect.left;
        const ry = e.clientY - rect.top;
        targetMx = (rx / Math.max(1, rect.width) - 0.5) * 2;
        targetMy = (ry / Math.max(1, rect.height) - 0.5) * 2;

        if (glowRef.current) {
          glowRef.current.style.background = `radial-gradient(340px at ${rx}px ${ry}px, rgba(255,255,255,0.13), transparent 70%)`;
        }
      }
    };

    const onPointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      const step60 = dt * 60;
      lastTs = now;

      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // Natural hero exit progress: 0 at top of page -> 1 when hero has scrolled past top
        const rawP = clamp01(-rect.top / Math.max(1, rect.height));

        const mouseLerp = 1 - Math.pow(1 - 0.065, step60);
        const scrollLerp = 1 - Math.pow(1 - 0.14, step60);

        currMx += (targetMx - currMx) * mouseLerp;
        currMy += (targetMy - currMy) * mouseLerp;
        smoothP += (rawP - smoothP) * scrollLerp;

        const visible = rect.bottom > -120 && rect.top < vh + 120;
        if (visible) {
          const sp = smoothP;

          // Plane 1: Clean OR Background (slower zoom, deeper shift)
          if (bgPlaneRef.current) {
            const bgScale = 1.03 + sp * 0.045;
            const bgX = currMx * 20;
            const bgY = currMy * 11 + sp * 24;
            bgPlaneRef.current.style.transform = `translate3d(${bgX.toFixed(2)}px, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
          }

          // Plane 2: Subtle Rear Surgical-Lamp Atmospheric Haze
          if (atmoPlaneRef.current) {
            const atmoX = currMx * 11 - sp * 14;
            const atmoY = currMy * 6 - sp * 10;
            atmoPlaneRef.current.style.transform = `translate3d(${atmoX.toFixed(2)}px, ${atmoY.toFixed(2)}px, 0)`;
          }

          // Plane 3: 100% Untouched Surgeon + Gold Frame + Loupes (zooms slightly closer as you scroll)
          if (subjectPlaneRef.current) {
            const fgScale = 1.0 + sp * 0.09;
            const fgX = -currMx * 9;
            const fgY = -currMy * 5 - sp * 16;
            subjectPlaneRef.current.style.transform = `translate3d(${fgX.toFixed(2)}px, ${fgY.toFixed(2)}px, 0) scale(${fgScale.toFixed(4)})`;
          }

          // Hero Copy + Ultra Customizable Card: smoothly fade up & disappear as you scroll
          if (contentRef.current) {
            const fadeOut = 1 - smoothstep(0.06, 0.56, sp);
            const riseY = -smoothstep(0.04, 0.58, sp) * 42;
            contentRef.current.style.opacity = fadeOut.toFixed(3);
            contentRef.current.style.transform = `translate3d(${(-currMx * 3).toFixed(2)}px, ${riseY.toFixed(2)}px, 0)`;
            contentRef.current.style.pointerEvents = fadeOut > 0.2 ? "auto" : "none";
          }

          // Original gentle hero opacity fade as it scrolls out (no frame resize / no border-radius)
          if (heroBoxRef.current) {
            const boxOpacity = 1 - sp * 0.2;
            heroBoxRef.current.style.opacity = boxOpacity.toFixed(3);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReduced]);

  return (
    <section id="top" className="relative overflow-hidden bg-transparent">
      <div
        ref={sectionRef}
        className="relative flex min-h-[86svh] md:min-h-[100svh] items-end justify-center"
      >
        <div
          ref={heroBoxRef}
          className="relative min-h-[86svh] md:min-h-[100svh] w-full overflow-hidden bg-[#030508]"
        >
          {/* Instant LCP Poster Fallback (always underneath — zero flash) */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src="/Apollo/Apollo3xFemale2.png"
              alt="Surgeon wearing HeliosX loupes in the OR"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* 2-Layer Parallax Plates (exact 1:1 object-cover inside matched -inset-[6%] bleed) */}
          {!prefersReduced && (
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                layersReady ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Plane 1: Clean Inpainted Operating Room Background */}
              <div
                ref={bgPlaneRef}
                className="pointer-events-none absolute -inset-[6%] z-[1] will-change-transform"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={bgImgRef}
                  src="/Apollo/Apollo3xFemale2-bg.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  fetchPriority="high"
                  onLoad={() => setBgLoaded(true)}
                  className="h-full w-full select-none object-cover object-center"
                />
              </div>

              {/* Plane 2: Subtle Rear Surgical-Lamp Rim Haze */}
              <div
                ref={atmoPlaneRef}
                className="pointer-events-none absolute -inset-[6%] z-[2] will-change-transform"
                style={{ opacity: 0.5 }}
              >
                <div
                  className="h-full w-full mix-blend-screen"
                  style={{
                    background:
                      "radial-gradient(50% 46% at 78% 18%, rgba(125,211,252,0.20), transparent 68%), radial-gradient(42% 42% at 54% 58%, rgba(94,234,212,0.10), transparent 72%)",
                  }}
                />
              </div>

              {/* Plane 3: 100% Untouched Original Surgeon + Gold Frame + Loupes */}
              <div
                ref={subjectPlaneRef}
                className="pointer-events-none absolute -inset-[6%] z-[3] will-change-transform"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={fgImgRef}
                  src="/Apollo/Apollo3xFemale2-subject.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  fetchPriority="high"
                  onLoad={() => setFgLoaded(true)}
                  className="h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          )}

          {/* Cursor-tracking optical light */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 z-[4]"
            style={{ mixBlendMode: "screen" }}
          />

          {/* Exact HeliosX Dark Scrims */}
          <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(circle_at_top_right,rgba(53,140,127,0.22),transparent_24%),linear-gradient(110deg,rgba(0,0,0,0.9)_14%,rgba(0,0,0,0.56)_46%,rgba(0,0,0,0.2)_72%,rgba(0,0,0,0.72)_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-56 bg-gradient-to-t from-black via-black/70 to-transparent" />

          {/* Existing Hero Copy + Ultra Customizable Card */}
          <div
            ref={contentRef}
            className="relative z-10 h-full w-full will-change-transform"
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
