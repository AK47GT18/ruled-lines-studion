"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const DISCIPLINES = [
  {
    num: "01",
    title: "Architectural Design",
    tagline: "Residential, Commercial & Institutional",
    description:
      "We design complete exterior envelopes—all elevations, not just the street face. Every residential, commercial, or institutional building is resolved to provoke a reaction from every angle.",
    deliverables: [
      "Residential, Commercial & Institutional",
      "All-Elevation Exterior Envelopes",
      "Design Consulting & Concept Development",
    ],
    image: "/images/projects/area-43-5-bedroom-renders/05.webp",
  },
  {
    num: "02",
    title: "Interior Architecture & Space Planning",
    tagline: "Inside & Outside Speaking One Language",
    description:
      "We integrate interior architecture and exterior design from day one so your interiors never feel like a separate building—delivering cohesive space planning, joinery, and atmosphere.",
    deliverables: [
      "Interior Architecture & Space Planning",
      "Custom Millwork & Lighting Integration",
      "Material & Finish Continuity",
    ],
    image: "/images/projects/mr-nyasulu-interior-offices/04.webp",
  },
  {
    num: "03",
    title: "Exterior, Façade & Boundary Design",
    tagline: "Walls, Gates, Driveways & Elevations",
    description:
      "Nothing is an afterthought—where the fence gets as much thought as the façade. Boundary walls, gates, driveways, and exterior elevations are resolved together from day one.",
    deliverables: [
      "Exterior & Façade Design",
      "Boundary, Fence & Gate Design",
      "Driveway & Arrival Sequencing",
    ],
    image: "/images/projects/area-43-4-bedroom-house-without-swimming-pool/03.webp",
  },
  {
    num: "04",
    title: "Landscape, Documentation & Supervision",
    tagline: "From First Sketch to Site Handover",
    description:
      "Landscape and site design are part of our scope from the first sketch, backed by precise ruled-line construction documentation and site supervision so contractors build exactly what was designed.",
    deliverables: [
      "Landscape & Site Design",
      "Construction Documentation (CAD)",
      "Site Supervision & Quality Control",
    ],
    image: "/images/projects/balaka-landscape-design/02.webp",
  },
];

export default function ServicesInteractive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DISCIPLINES[activeIdx];

  return (
    <section className="py-20 md:py-28 px-5 md:px-10 bg-white">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#66645E]">
                360 Design · Our Services
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              One studio. One drawing set.
            </h2>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 font-body text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
          >
            Let Us Design the Whole Thing
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Clean Unboxed Split: Left Hairline Index, Right Visual + Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Hairline Selector List */}
          <div className="lg:col-span-5 divide-y divide-black/12 border-y border-black/12">
            {DISCIPLINES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="relative w-full py-6 pl-5 pr-2 text-left transition-all group"
                >
                  <span
                    className={`absolute left-0 top-5 bottom-5 w-[3px] rounded-full transition-colors ${
                      isActive ? "bg-[#FF4D00]" : "bg-transparent"
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-body text-xs font-semibold ${
                        isActive ? "text-[#FF4D00]" : "text-[#66645E]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-body text-xs text-[#66645E]">
                      {item.tagline}
                    </span>
                  </div>
                  <div
                    className={`mt-1.5 font-display text-xl sm:text-2xl font-semibold transition-colors ${
                      isActive
                        ? "text-[#0A0A0A]"
                        : "text-[#0A0A0A]/45 group-hover:text-[#0A0A0A]"
                    }`}
                  >
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Unboxed Visual + Spec Readout */}
          <div className="lg:col-span-7">
            <div className="relative h-[300px] sm:h-[380px] w-full rounded-[20px] overflow-hidden bg-[#0A0A0A]">
              <Image
                src={current.image}
                alt={current.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-all duration-500"
              />
            </div>

            <div className="mt-7">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                {current.title}
              </h3>
              <p className="mt-3 text-base text-[#52504B] leading-relaxed">
                {current.description}
              </p>

              <div className="mt-6 pt-6 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {current.deliverables.map((deliv, i) => (
                  <div key={deliv}>
                    <div className="font-body text-[11px] font-semibold text-[#FF4D00]">
                      0{i + 1}
                    </div>
                    <div className="font-display text-sm font-semibold text-[#0A0A0A] mt-0.5">
                      {deliv}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
