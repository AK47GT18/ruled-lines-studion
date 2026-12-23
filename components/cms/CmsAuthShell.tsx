"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const SLIDES = [
  {
    image: "/images/hero-house.jpg",
    title: "Kuro Courtyard Pavilion",
    location: "Area 43 · Lilongwe, Malawi",
  },
  {
    image: "/images/project-01.jpg",
    title: "Mangochi Lakefront Villa",
    location: "Lake Malawi · Mangochi",
  },
  {
    image: "/images/studio-desk.jpg",
    title: "Area 47 Drafting Studio",
    location: "Lilongwe · Headquarters",
  },
];

export default function CmsAuthShell({ children }: { children: ReactNode }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = SLIDES[slideIdx];

  return (
    <main className="relative min-h-screen lg:h-screen w-full bg-white lg:overflow-hidden flex flex-col lg:flex-row">
      {/* Left Architectural Visual Panel with 45-Degree Diagonal Slash */}
      <div className="relative h-[36vh] min-h-[240px] lg:h-screen lg:w-[54%] shrink-0 bg-[#0A0A0A] text-white overflow-hidden lg:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] flex flex-col justify-between p-6 sm:p-10">
        <Image
          src={current.image}
          alt={current.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 54vw"
          className="object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/55" />

        {/* Top Bar (kept safely left of the diagonal slash) */}
        <div className="relative z-10 flex items-center justify-between gap-4 lg:pr-12">
          <span className="font-display text-sm font-semibold tracking-tight text-white">
            Selected Works
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-body text-xs font-medium text-white/80 hover:text-[#FF4D00] transition-colors"
            >
              Public Site
            </Link>
            <Link
              href="/cms"
              className="rounded-full border border-white/35 px-4 py-1.5 font-body text-xs font-medium text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] transition-colors"
            >
              Studio CMS
            </Link>
          </div>
        </div>

        {/* Bottom Architect Badge + Prev/Next Controls (padded left of 82% slash) */}
        <div className="relative z-10 flex items-end justify-between gap-4 lg:pr-24">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative h-10 w-10 shrink-0 rounded-full overflow-hidden border border-white/30">
              <Image
                src="/images/team-1.jpg"
                alt="Marcus Lindqvist"
                fill
                sizes="40px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-semibold text-white truncate">
                {current.title}
              </div>
              <div className="font-body text-xs text-white/75 truncate">
                {current.location}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
                )
              }
              aria-label="Previous architectural work"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % SLIDES.length)}
              aria-label="Next architectural work"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Full-Height White Auth Form Panel (Zero overlap, fits 100vh) */}
      <div className="relative flex-1 lg:h-screen bg-white flex flex-col justify-between p-6 sm:p-10 lg:py-8 lg:px-12">
        {/* Top Brand + Region Pill */}
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#0A0A0A]">
              <span className="h-3.5 w-[2px] bg-[#FF4D00]" />
              <span className="ml-1 h-3.5 w-[2px] bg-white" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#0A0A0A]">
              RULED LINES
            </span>
          </Link>

          <span className="rounded-full border border-black/15 px-3.5 py-1 font-body text-xs font-medium text-[#0A0A0A]">
            MW · EN
          </span>
        </div>

        <div className="my-auto py-4">{children}</div>

        <div className="text-center font-body text-[11px] text-[#66645E]">
          Ruled Lines Studio CMS · Area 47, Lilongwe, Malawi
        </div>
      </div>
    </main>
  );
}
