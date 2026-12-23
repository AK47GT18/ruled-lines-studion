import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import ServicesInteractive from "@/components/ServicesInteractive";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services — Ruled Lines Studio",
  description:
    "Architectural design, electronic CAD & 3D BIM modeling, structural engineering, and interior systems by Ruled Lines Studio.",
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
      "Interactive 3D structural models, electronic floor plans, material boards, and cantilever studies.",
    image: "/images/phase-02.svg",
    alt: "Cartoon illustration of architects sketching 3D massing and floor plans",
  },
  {
    step: "Phase 03",
    title: "Technical CAD & Permits",
    duration: "Months 03–06",
    summary:
      "Full structural calculations, MEP coordination, energy modeling, and municipal permit approvals.",
    image: "/images/phase-03.jpg",
    alt: "Cartoon illustration of engineers reviewing CAD blueprints and permit stamps",
  },
  {
    step: "Phase 04",
    title: "Build Administration",
    duration: "Months 07–20",
    summary:
      "Weekly site observation, steel & formwork sign-offs, custom millwork inspection, and final handover.",
    image: "/images/phase-04.jpg",
    alt: "Cartoon illustration of a crane lifting a steel beam onto a concrete frame",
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
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 flex items-center justify-center">
            <h1 className="font-display font-semibold tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white text-center select-none">
              Services
            </h1>
          </div>
        </section>

        {/* 02 // Interactive Unified Disciplines Split (No Clunky Accordions) */}
        <ServicesInteractive />

        {/* 03 // 4-Stage Project Delivery — Open Cardless Editorial Columns */}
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
                From initial land survey to steel erection and final interior
                handover.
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
      </main>

      <Footer />
    </div>
  );
}
