"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import WaveText from "@/components/WaveText";
import CountUp from "@/components/CountUp";

const INTERIOR_SLIDES = [
  {
    src: "/images/build-04-3d.jpg",
    title: "Timber & Concrete Living Pavilion",
    meta: "01 / 03 · Interior Architecture",
  },
  {
    src: "/images/hero-house.jpg",
    title: "Twilight Cantilevered Courtyard",
    meta: "02 / 03 · Blackened Steel & Cedar",
  },
  {
    src: "/images/studio-desk.jpg",
    title: "Studio Drafting & CAD Detailing",
    meta: "03 / 03 · Technical Documentation",
  },
];

const METRICS = [
  { value: 18, padZero: false, label: "Years of Practice" },
  { value: 64, padZero: false, label: "Built Works" },
  { value: 11, padZero: false, label: "Design Awards" },
  { value: 9, padZero: true, label: "Partner Studios" },
  { value: 27, padZero: false, label: "Active Sites" },
];

const DISCIPLINES = [
  {
    num: "01",
    title: "Architecture",
    detail:
      "Full-scope residential, cultural, and pavilion architecture—from topographic site analysis and schematic massing to construction administration.",
  },
  {
    num: "02",
    title: "Spatial Engineering",
    detail:
      "Long-span steel cantilevers, post-tensioned concrete slabs, and seismic-resilient structural systems integrated seamlessly into clean geometry.",
  },
  {
    num: "03",
    title: "Interior Systems",
    detail:
      "Bespoke architectural millwork, board-formed concrete surfaces, hidden acoustic treatments, and 2700K indirect lighting.",
  },
  {
    num: "04",
    title: "Landscape & Site",
    detail:
      "Reflecting water courts, basalt hardscaping, native drought-tolerant planting, and microclimate solar orientation.",
  },
];

export default function ProjectsAndStudio() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [openDiscipline, setOpenDiscipline] = useState<string>("01");

  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % INTERIOR_SLIDES.length);
  const prevSlide = () =>
    setSlideIdx(
      (prev) => (prev - 1 + INTERIOR_SLIDES.length) % INTERIOR_SLIDES.length
    );

  return (
    <>
      {/* Selected Work — 1 + 2 Asymmetric Bento on Pure White (Inspired by Image 6) */}
      <section
        id="work"
        className="scroll-blur-section py-20 md:py-28 px-5 md:px-10 bg-white text-[#0A0A0A] border-t border-black/8"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-[#FF4D00]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                  Selected Work
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                Built Monoliths & Residences
              </h2>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 font-body text-xs font-medium text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
            >
              <WaveText text="View All Projects" scrollWave />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large Primary Card */}
            <Link
              href="/projects/kuro-courtyard-pavilion"
              className="scroll-reveal-card lg:col-span-7 group relative min-h-[420px] sm:min-h-[540px] rounded-[22px] overflow-hidden bg-[#F6F5F1] block"
            >
              <Image
                src="/images/project-01.jpg"
                alt="Cedar Courtyard Residence"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="rounded-full bg-[#FF4D00] px-3 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                  Project №85
                </span>
                <span className="rounded-full bg-white/90 backdrop-blur-md px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                  484 m² · Lilongwe
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    Kuro Courtyard Pavilion
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    Board-formed concrete, blackened steel & reflecting pool.
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0A0A0A] group-hover:bg-[#FF4D00] group-hover:text-white transition-colors">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>

            {/* Right 2 Stacked Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Link
                href="/projects/cedar-basalt-living-atrium"
                className="scroll-reveal-card group relative min-h-[258px] flex-1 rounded-[22px] overflow-hidden bg-[#F6F5F1] block"
              >
                <Image
                  src="/images/build-04-3d.jpg"
                  alt="Cedar & Basalt Living Atrium"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/92 backdrop-blur-md px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                    Project №79 · Zomba
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Zomba Plateau Living Atrium
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5">
                      Mulanje cedar wall & sliding steel glazing
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#FF4D00]" />
                </div>
              </Link>

              <Link
                href="/projects/ridge-coastal-terrace"
                className="scroll-reveal-card group relative min-h-[258px] flex-1 rounded-[22px] overflow-hidden bg-[#F6F5F1] block"
              >
                <Image
                  src="/images/build-05-finished.jpg"
                  alt="Ridge Coastal Terrace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-white/92 backdrop-blur-md px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                    Project №74 · Mzuzu
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Nyika Ridge Terrace
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5">
                      Cantilevered limestone terrace & pool
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#FF4D00]" />
                </div>
              </Link>
            </div>
          </div>

          {/* Interior Atmosphere Carousel (Inspired by Image 1) */}
          <div className="mt-20 pt-14 border-t border-black/10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#66645E]">
                  Interior Atmosphere
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0A0A0A] mt-1">
                  The atmosphere of ruled space
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous interior slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next interior slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="scroll-curtain relative h-[320px] sm:h-[460px] rounded-[22px] overflow-hidden bg-[#F6F5F1]">
              {INTERIOR_SLIDES.map((slide, idx) => (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    idx === slideIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 1400px) 100vw, 1400px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#FF4D00] bg-white/95 px-3 py-1 rounded-full inline-block">
                      {slide.meta}
                    </span>
                    <div className="font-display text-xl sm:text-2xl font-semibold text-white mt-2">
                      {slide.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 h-[2px] w-full bg-black/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF4D00] transition-all duration-500"
                style={{
                  width: `${((slideIdx + 1) / INTERIOR_SLIDES.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Manifesto, Metrics & Disciplines Accordion (Signal Orange Band) */}
      <section
        id="studio"
        className="scroll-blur-section py-20 md:py-28 px-5 md:px-10 bg-[#FF4D00] text-[#0A0A0A] border-t border-black/15"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="h-[2px] w-6 bg-[#0A0A0A]" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Studio & Disciplines
            </span>
          </div>

          {/* Inline Image Pill Editorial Statement */}
          <div className="font-display text-2xl sm:text-4xl md:text-[3rem] font-semibold leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] max-w-5xl">
            We design contemporary residences where{" "}
            <span className="text-white">geometry,</span>{" "}
            <span className="inline-block relative align-middle h-9 w-20 sm:h-11 sm:w-28 rounded-full overflow-hidden border-2 border-white/60 mx-1">
              <Image
                src="/images/hero-house.jpg"
                alt="Architectural light"
                fill
                sizes="120px"
                className="object-cover"
              />
            </span>{" "}
            light and concrete{" "}
            <span className="inline-block relative align-middle h-9 w-20 sm:h-11 sm:w-28 rounded-full overflow-hidden border-2 border-white/60 mx-1">
              <Image
                src="/images/build-02-plan.jpg"
                alt="Drafting precision"
                fill
                sizes="120px"
                className="object-cover"
              />
            </span>{" "}
            exist in quiet <span className="text-white">balance.</span>
          </div>

          {/* 5-Column Clean Hairline Metrics Strip */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-y border-black/20 divide-y sm:divide-y-0 sm:divide-x divide-black/20">
            {METRICS.map((m) => (
              <div key={m.label} className="py-8 px-5">
                <div className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
                  <CountUp end={m.value} padZero={m.padZero} />
                </div>
                <div className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Disciplines Accordion */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Practice Disciplines
              </h3>
              <p className="mt-3 text-sm text-white/90 leading-relaxed">
                Ruled Lines Studio integrates architectural design, structural
                engineering, and interior craft under one roof.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/20 border-y border-black/20">
              {DISCIPLINES.map((d) => {
                const isOpen = openDiscipline === d.num;
                return (
                  <div key={d.num}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDiscipline(isOpen ? "" : d.num)
                      }
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <div className="flex items-center gap-6">
                        <span className="font-body text-xs font-semibold text-white">
                          {d.num}
                        </span>
                        <span className="font-display text-xl font-semibold text-[#0A0A0A] group-hover:text-white transition-colors">
                          {d.title}
                        </span>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0A] text-white">
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#FF4D00]" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-10 pr-8 text-sm text-white/95 leading-relaxed">
                        {d.detail}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
