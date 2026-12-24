import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ServicesInteractive from "@/components/ServicesInteractive";
import WhoWeWorkWith from "@/components/WhoWeWorkWith";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services — Ruled Lines Studio",
  description:
    "360 Design services in Lilongwe, Malawi: architectural design, interior architecture, exterior & façade design, landscape, boundary, and site supervision.",
};

const PHASES = [
  {
    step: "Phase 01",
    title: "Site & Feasibility",
    duration: "Weeks 01–04",
    summary:
      "Topographic survey, zoning envelope verification, solar path modeling, and preliminary budget alignment.",
    image: "/images/phase-01.jpg",
    alt: "Cartoon illustration of architects surveying a building site",
  },
  {
    step: "Phase 02",
    title: "Schematic & 3D Massing",
    duration: "Weeks 05–12",
    summary:
      "Interactive 3D structural models, electronic floor plans, material boards, and 360 elevation studies.",
    image: "/images/phase-02.svg",
    alt: "Cartoon illustration of architects sketching 3D massing and floor plans",
  },
  {
    step: "Phase 03",
    title: "Technical CAD & Permits",
    duration: "Months 03–06",
    summary:
      "Precise, fully resolved ruled-line drawings, structural coordination, and municipal permit approvals.",
    image: "/images/phase-03.jpg",
    alt: "Cartoon illustration of engineers reviewing CAD blueprints and permit stamps",
  },
  {
    step: "Phase 04",
    title: "Site Supervision",
    duration: "Months 07–20",
    summary:
      "Construction documentation support and site supervision so contractors build exactly what was designed.",
    image: "/images/phase-04.jpg",
    alt: "Cartoon illustration of a crane lifting a steel beam onto a concrete frame",
  },
];

const PROBLEMS_SOLVED = [
  {
    num: "01",
    tag: "Complete Envelopes",
    problem:
      "“My building looks great from the front but feels unfinished everywhere else?”",
    solution:
      "We design complete exterior envelopes — all elevations, not just the face.",
  },
  {
    num: "02",
    tag: "Unified Language",
    problem: "“My interior and exterior feel like two different buildings?”",
    solution:
      "We integrate interior architecture and exterior design from day one so the two speak the same language.",
  },
  {
    num: "03",
    tag: "Landscape & Boundary",
    problem: "“Nobody thought about the landscape until it was too late?”",
    solution:
      "Landscape, boundary walls, driveways, and outdoor transitions are part of our design scope from the first sketch.",
  },
  {
    num: "04",
    tag: "Ruled-Line Precision",
    problem: "“The details on site never matched the vision on paper?”",
    solution:
      "We produce precise, fully resolved drawings — ruled lines — so contractors build exactly what was designed.",
  },
  {
    num: "05",
    tag: "Built for Distinction",
    problem:
      "“I wanted something that stands out but got something that just fits in?”",
    solution:
      "We design for distinction. Every project is built to provoke a reaction, not just pass a glance.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* 01 // Full-Bleed Architectural Hero Banner */}
        <section className="relative h-[56vh] min-h-[400px] max-h-[600px] w-full overflow-hidden bg-[#0A0A0A]">
          <Image
            src="/images/build-03-frame.jpg"
            alt="Ruled Lines Studio architectural steel and glass engineering"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/65" />
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col items-center justify-center text-center">
            <h1 className="font-display font-semibold tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white select-none">
              Services
            </h1>
            <p className="mt-3 font-body text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80">
              Precision in every direction
            </p>
          </div>
        </section>

        {/* 02 // Interactive Unified Disciplines Split */}
        <ServicesInteractive />

        {/* 03 // What We Do — Signal Orange Architectural Ledger */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-[#FF4D00] text-[#0A0A0A] border-t border-black/15">
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-[#0A0A0A]" />
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-white">
                  What We Do
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] leading-tight">
                We solve the problems{" "}
                <span className="text-white">
                  most design practices leave behind.
                </span>
              </h2>
              <p className="mt-4 text-sm text-white/90 leading-relaxed">
                Every gap between exterior, interior, landscape, and site
                execution disappears when{" "}
                <span className="text-[#0A0A0A] font-semibold">
                  one studio holds the entire ruled-line drawing set.
                </span>
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/15 border-y border-black/15">
              {PROBLEMS_SOLVED.map((item) => (
                <div
                  key={item.num}
                  className="group relative py-8 pl-6 transition-colors hover:bg-black/[0.04]"
                >
                  <span className="absolute left-0 top-8 bottom-8 w-[3px] rounded-full bg-black/25 group-hover:bg-white transition-colors" />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs font-semibold text-white">
                      {item.num}
                    </span>
                    <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A]">
                      {item.tag}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                    <p className="md:col-span-5 font-display text-base font-medium text-[#0A0A0A]/85 italic leading-snug">
                      {item.problem}
                    </p>
                    <div className="md:col-span-1 hidden md:flex justify-center">
                      <ArrowRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <p className="md:col-span-6 font-display text-lg font-semibold text-white group-hover:text-[#0A0A0A] transition-colors leading-snug">
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 // 4-Stage Project Delivery — Open Cardless Editorial Columns */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-white border-t border-black/10">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
              <div>
                <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-2">
                  Workflow
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em]">
                  Four-stage project delivery
                </h2>
              </div>
              <p className="text-sm text-[#52504B] max-w-sm">
                From first sketch and ruled-line drawings to full site
                supervision.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {PHASES.map((p) => (
                <article key={p.step} className="flex flex-col">
                  <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[#FAF9F6] mb-5">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex items-center justify-between font-body text-xs font-semibold pt-4 border-t border-black/12">
                    <span className="text-[#FF4D00]">{p.step}</span>
                    <span className="text-[#66645E]">{p.duration}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0A0A0A]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52504B] leading-relaxed">
                    {p.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 // Who We Work With (Interactive Cartoon Row + Scroll Highlight) */}
        <WhoWeWorkWith />
      </main>

      <Footer />
    </div>
  );
}
