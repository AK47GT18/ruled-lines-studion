"use client";

import Image from "next/image";
import { useState } from "react";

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
    label: "SITE & BOUNDARY",
    title: "Site Datum, Boundary & Foundation",
    description:
      "Boundary walls, gates, driveways, and foundation footings are resolved from day one—so the fence gets as much thought as the façade.",
    spec: "360 SITE & BOUNDARY · LILONGWE",
    image: "/images/projects/area-43-4-bedroom-house-without-swimming-pool/01.webp",
    alt: "Architectural boundary wall, timber gate, and stone-clad entrance",
  },
  {
    index: "02",
    label: "RULED-LINE CAD",
    title: "One Drawing Set, Zero Ambiguity",
    description:
      "A ruled line knows exactly where it begins and ends. We produce precise, fully resolved drawings so contractors build exactly what was designed.",
    spec: "ONE DRAWING SET · RULED LINES",
    image: "/images/build-02-plan.jpg",
    alt: "Architect drafting electronic floor plan with scale ruler",
  },
  {
    index: "03",
    label: "ALL ELEVATIONS",
    title: "Complete Exterior Envelope",
    description:
      "We don't design fronts—we design wholes. All four elevations, overhangs, and structural frames are resolved to stand out from every angle.",
    spec: "360 EXTERIOR ENVELOPE · EVERY ANGLE",
    image: "/images/projects/area-43-4-bedroom-house-without-swimming-pool/02.webp",
    alt: "Complete exterior elevation with cantilevered eaves and glazed terrace",
  },
  {
    index: "04",
    label: "INTERIOR & LANDSCAPE",
    title: "Unified Interior & Garden Transitions",
    description:
      "Interior architecture and landscape design speak the same language from day one—where the garden talks to the building and the building talks back.",
    spec: "INTERIOR + LANDSCAPE · ONE INTENT",
    image: "/images/projects/balaka-landscape-design/01.webp",
    alt: "Landscaped architectural courtyard and garden transitions",
  },
  {
    index: "05",
    label: "360 BUILT FORM",
    title: "Precision in Every Direction",
    description:
      "Designed to be seen from every angle and remembered from all of them—spaces built for clients who are done with ordinary.",
    spec: "360 DESIGN · DELIVERED",
    image: "/images/projects/felix-3-bedroom-house/01.webp",
    alt: "Completed 360 architectural residence with sheltered veranda and garden",
  },
];

export default function HouseBuildSequence() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);

  const activeStage = BUILD_STAGES[activeIdx];
  const completionPct = Math.round(
    ((activeIdx + 1) / BUILD_STAGES.length) * 100
  );

  const selectStage = (idx: number) => {
    if (idx === activeIdx) return;
    setPrevIdx(activeIdx);
    setActiveIdx(idx);
  };

  return (
    <section
      id="process"
      className="py-20 md:py-28 px-5 md:px-10 bg-[#F6F5F1] text-[#0A0A0A] border-t border-black/8"
      aria-label="Interactive house construction sequence"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Top Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#66645E]">
                Construction Process
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              From site datum to finished residence
            </h2>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#66645E]">
              Phase
            </span>
            <span className="font-display text-2xl md:text-3xl font-semibold text-[#FF4D00]">
              {activeStage.index}
            </span>
            <span className="font-body text-xs font-semibold text-[#66645E]">
              / 05
            </span>
          </div>
        </div>

        {/* Mobile Phase Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 lg:hidden">
          {BUILD_STAGES.map((stage, idx) => (
            <button
              key={stage.index}
              type="button"
              onClick={() => selectStage(idx)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 font-body text-xs font-medium border transition-colors ${
                idx === activeIdx
                  ? "border-[#FF4D00] bg-[#FF4D00] text-white"
                  : "border-black/15 bg-white text-[#66645E]"
              }`}
            >
              {`${stage.index} · ${stage.label}`}
            </button>
          ))}
        </div>

        {/* Main 2-Column Interactive Selector Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Minimalist Phase Selector List */}
          <div className="hidden lg:flex lg:col-span-4 flex-col divide-y divide-black/10 border-y border-black/10">
            {BUILD_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => selectStage(idx)}
                  className={`relative text-left py-4 pl-4 pr-2 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "opacity-100"
                      : "opacity-45 hover:opacity-80"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-all duration-300 ${
                      isActive ? "bg-[#FF4D00]" : "bg-transparent"
                    }`}
                  />
                  <div className="font-body text-xs font-semibold text-[#FF4D00]">
                    {stage.index} · {stage.label}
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

          {/* Right Stacked Image Frame (Shutter-Wipe Transition on Selection) */}
          <div className="lg:col-span-8 relative h-[360px] sm:h-[460px] md:h-[520px] w-full rounded-[20px] md:rounded-[26px] overflow-hidden bg-[#0A0A0A] shadow-[0_24px_70px_rgba(0,0,0,0.08)]">
            {BUILD_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeIdx;
              const isPrevious = idx === prevIdx && prevIdx !== activeIdx;
              return (
                <div
                  key={stage.index}
                  className={`absolute inset-0 ${
                    isCurrent
                      ? "z-10 animate-shutter-wipe"
                      : isPrevious
                        ? "z-[5] opacity-100"
                        : "z-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    quality={75}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              );
            })}

            {/* Clean Bottom Overlay Pill */}
            <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 pointer-events-none">
              <div className="rounded-xl bg-white/94 backdrop-blur-md px-4 py-3 shadow-lg max-w-md">
                <div className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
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
        <div className="mt-8 flex flex-col gap-2.5">
          <div className="flex items-center justify-between font-body text-xs font-medium text-[#66645E]">
            <span>Select a construction phase</span>
            <span className="text-[#0A0A0A] font-semibold">
              {completionPct}% Complete
            </span>
          </div>
          <div className="h-[2px] w-full bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF4D00] transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
