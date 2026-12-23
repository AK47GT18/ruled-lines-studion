"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface BuildStage {
  index: string;
  label: string;
  title: string;
  description: string;
  spec: string;
  image: string;
  alt: string;
}

const BUILD_STAGES: BuildStage[] = [
  {
    index: "01",
    label: "SITE & FOUNDATION",
    title: "Site Survey & Concrete Slab",
    description:
      "Laser-leveled datum lines, rebar reinforcement grids, and poured concrete footings anchor the structure to the terrain.",
    spec: "DATUM +0.00m · REBAR GRID",
    image: "/images/build-01-site.jpg",
    alt: "Concrete and rebar architectural site foundation",
  },
  {
    index: "02",
    label: "ELECTRONIC PLAN",
    title: "CAD Drafting & Spatial Axes",
    description:
      "Precision electronic floor plans organize circulation, solar orientation, and structural spans before fabrication.",
    spec: "1,200mm MODULE · CAD REV 04",
    image: "/images/build-02-plan.jpg",
    alt: "Architect drafting electronic floor plan with scale ruler",
  },
  {
    index: "03",
    label: "STRUCTURAL FRAME",
    title: "Steel Frame & Glazed Envelope",
    description:
      "Blackened steel columns and curtain-wall mullions establish long-span cantilevers and uninterrupted daylight openings.",
    spec: "6.40m CANTILEVER · LOW-IRON GLASS",
    image: "/images/build-03-frame.jpg",
    alt: "Modern structural steel and glass architectural frame",
  },
  {
    index: "04",
    label: "ARCHITECTURAL SHELL",
    title: "Monolithic Exterior & Pool Court",
    description:
      "Clean geometric volumes, travertine terraces, and deep overhangs lock together into a cohesive architectural form.",
    spec: "484 m² BUILT · THERMAL ENVELOPE",
    image: "/images/build-05-finished.jpg",
    alt: "Completed modern white architectural house with courtyard pool",
  },
  {
    index: "05",
    label: "BUILT RESIDENCE",
    title: "Illuminated Twilight Form",
    description:
      "Warm 2700K architectural lighting brings timber, blackened steel, and glass to life at dusk.",
    spec: "PROJECT №85 · DELIVERED",
    image: "/images/hero-house.jpg",
    alt: "Completed modern black and timber residence illuminated at twilight",
  },
];

export default function HouseBuildSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const current = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      setProgress(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const totalStages = BUILD_STAGES.length;
  const scaled = progress * (totalStages - 1);
  const activeIdx = Math.min(
    totalStages - 1,
    Math.max(0, Math.round(scaled))
  );
  const activeStage = BUILD_STAGES[activeIdx];
  const completionPct = Math.round(progress * 100);

  const jumpToStage = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const targetTop =
      el.offsetTop + (idx / (totalStages - 1)) * totalScrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative h-[360vh] bg-[#F6F5F1] text-[#0A0A0A] border-t border-black/8"
      aria-label="Scroll-driven house construction sequence"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-5 md:px-10 pt-24 pb-8">
        {/* Top Header Row */}
        <div className="mx-auto w-full max-w-[1400px] flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                Construction Process
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              From site datum to finished residence
            </h2>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#66645E]">
              Phase
            </span>
            <span className="font-display text-2xl md:text-3xl font-semibold text-[#FF4D00]">
              {activeStage.index}
            </span>
            <span className="font-mono-tech text-xs text-[#66645E]">
              / 05
            </span>
          </div>
        </div>

        {/* Main 2-Column Sticky Showcase */}
        <div className="mx-auto w-full max-w-[1400px] flex-1 my-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-0">
          {/* Left Minimalist Step List (No heavy boxes, pure Swiss hairlines) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col divide-y divide-black/10 border-y border-black/10">
            {BUILD_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  className={`relative text-left py-4 pl-4 pr-2 transition-all duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-40 hover:opacity-75"
                  }`}
                >
                  {/* Orange active vertical bar */}
                  <span
                    className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-all duration-300 ${
                      isActive ? "bg-[#FF4D00]" : "bg-transparent"
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#FF4D00]">
                      {stage.index} · {stage.label}
                    </span>
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                    {stage.title}
                  </div>
                  {isActive && (
                    <p className="mt-1.5 text-sm text-[#52504B] leading-relaxed">
                      {stage.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Stacked Image Frame (Smooth MotiveOne-style cross-phase) */}
          <div className="lg:col-span-8 relative h-full min-h-[340px] max-h-[64vh] w-full rounded-[20px] md:rounded-[26px] overflow-hidden bg-white shadow-[0_24px_70px_rgba(0,0,0,0.08)] border border-black/8">
            {BUILD_STAGES.map((stage, idx) => {
              const distance = scaled - idx;
              const isBase = idx === 0;
              const enterProgress = isBase
                ? 1
                : Math.min(1, Math.max(0, scaled - (idx - 1)));
              const exitFade =
                distance > 0.4 ? Math.max(0, 1 - (distance - 0.4) * 1.4) : 1;
              const layerOpacity = isBase
                ? distance > 0.45
                  ? Math.max(0.15, 1 - (distance - 0.45))
                  : 1
                : enterProgress * exitFade;

              const clipBottom = isBase
                ? 0
                : Math.max(0, (1 - enterProgress) * 100);
              const scale = 1.05 - enterProgress * 0.05;

              return (
                <div
                  key={stage.index}
                  className="absolute inset-0 will-change-transform"
                  style={{
                    opacity: layerOpacity,
                    clipPath: `inset(0 0 ${clipBottom}% 0)`,
                    transform: `scale(${scale.toFixed(4)}) translateZ(0)`,
                    zIndex: idx + 1,
                  }}
                >
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                    priority={idx <= 1}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
              );
            })}

            {/* Clean Bottom Overlay Pill */}
            <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4 pointer-events-none">
              <div className="rounded-xl bg-white/94 backdrop-blur-md px-4 py-3 shadow-lg max-w-md">
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4D00]">
                  {activeStage.spec}
                </div>
                <div className="font-display text-base sm:text-lg font-semibold text-[#0A0A0A] mt-0.5">
                  {activeStage.title}
                </div>
                <p className="lg:hidden text-xs text-[#52504B] mt-1">
                  {activeStage.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Progress Track */}
        <div className="mx-auto w-full max-w-[1400px] flex flex-col gap-3">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#66645E]">
            <span>Scroll to build</span>
            <span className="text-[#0A0A0A] font-medium">
              {completionPct}% Complete
            </span>
          </div>
          <div className="h-[2px] w-full bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF4D00] transition-[width] duration-75"
              style={{ width: `${Math.max(4, completionPct)}%` }}
            />
          </div>
          {/* Mobile Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
            {BUILD_STAGES.map((stage, idx) => (
              <button
                key={stage.index}
                type="button"
                onClick={() => jumpToStage(idx)}
                className={`shrink-0 rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] border transition-colors ${
                  idx === activeIdx
                    ? "border-[#FF4D00] bg-[#FF4D00] text-white"
                    : "border-black/15 bg-white text-[#66645E]"
                }`}
              >
                {`${stage.index} ${stage.label}`}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
