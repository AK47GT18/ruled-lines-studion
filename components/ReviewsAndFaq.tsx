"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, Quote } from "lucide-react";

const REVIEWS = [
  {
    num: "01",
    quote:
      "Ruled Lines Studio translated our Area 43 ridge plot into a calm, sunlit concrete pavilion. Walking through the 3D BIM model months before pouring concrete gave us total confidence.",
    author: "Kondwani & Thandiwe Banda",
    role: "Homeowners",
    project: "AREA 43 5 BEDROOM RENDERS · Lilongwe, Malawi",
    image: "/images/projects/area-43-5-bedroom-renders/04.webp",
  },
  {
    num: "02",
    quote:
      "Their precision on fluted timber joinery and concealed lighting transformed our executive suites. Every sightline feels deliberate and effortless.",
    author: "Mr. Nyasulu",
    role: "Managing Director",
    project: "Mr Nyasulu Interior Offices · Lilongwe, Malawi",
    image: "/images/projects/mr-nyasulu-interior-offices/03.webp",
  },
  {
    num: "03",
    quote:
      "From zoning feasibility to final site inspection in Chitedze, the team operated as one unified studio. Zero change-order surprises and extraordinary craft.",
    author: "P & L Kusani",
    role: "Homeowners",
    project: "P & L Kusani Chitedze 4 Bedroom House · Lilongwe, Malawi",
    image: "/images/projects/p-and-l-kusani-chitedze-4-bedroom-house/03.webp",
  },
];

const FAQS = [
  {
    q: "What project scales does Ruled Lines Studio take on?",
    a: "We specialize in bespoke single-family residences (300–900 m²), boutique cultural pavilions, and architectural interior transformations across Malawi.",
  },
  {
    q: "How does your electronic CAD & 3D BIM workflow benefit clients?",
    a: "Every client receives real-time 3D massing models and interactive electronic floor plans early in schematic design, eliminating costly field surprises.",
  },
  {
    q: "What is the typical timeline from concept to completion?",
    a: "Schematic design and city council permitting typically span 4–6 months, followed by 12–18 months of precision construction administration.",
  },
  {
    q: "Do you work outside Lilongwe?",
    a: "Yes. While our primary drafting studio is in Area 47, Lilongwe, we execute residential and pavilion commissions in Blantyre, Mangochi, Zomba, Mzuzu, and across Southern Africa.",
  },
];

export default function ReviewsAndFaq() {
  const [activeReview, setActiveReview] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const current = REVIEWS[activeReview];
  const nextReview = () =>
    setActiveReview((prev) => (prev + 1) % REVIEWS.length);
  const prevReview = () =>
    setActiveReview((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section className="scroll-blur-section py-20 md:py-28 px-5 md:px-10 bg-white text-[#0A0A0A] border-t border-black/8">
      <div className="mx-auto max-w-[1400px]">
        {/* Editorial Featured Review Showcase */}
        <div className="pb-20 border-b border-black/10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-[#FF4D00]" />
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#66645E]">
                  Client Perspectives
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                Built on trust & precision
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="scroll-curtain grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] rounded-[22px] overflow-hidden bg-[#0A0A0A]">
              <Image
                src={current.image}
                alt={current.project}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="font-display text-lg font-semibold">
                  {current.project}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[22px] bg-[#0A0A0A] text-white p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <Quote className="h-8 w-8 text-[#FF4D00] mb-6" />
                <blockquote className="font-display text-xl sm:text-2xl md:text-[1.75rem] font-medium leading-snug tracking-[-0.02em] text-white">
                  “{current.quote}”
                </blockquote>
              </div>

              <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display text-base font-semibold text-white">
                    {current.author}
                  </div>
                  <div className="font-body text-xs text-white/60 mt-0.5">
                    {current.role} · {current.project}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Below Reviews */}
        <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00]">
                FAQ
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-sm text-[#52504B] leading-relaxed max-w-sm">
              Key details on our architectural scope, 3D BIM workflow, and
              construction timelines in Malawi.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0A0A0A] group-hover:text-[#FF4D00] transition-colors">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/12 text-[#0A0A0A] group-hover:border-[#FF4D00]">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#FF4D00]" />
                      ) : (
                        <Plus className="h-4 w-4 text-[#66645E]" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#52504B] leading-relaxed pr-10">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
