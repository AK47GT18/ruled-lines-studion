"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const ABOUT_FAQS = [
  {
    q: "What does 360 Design mean at Ruled Lines Studio?",
    a: "We don't design fronts—we design wholes. Exterior, interior, landscape, and boundary walls, gates, and driveways are resolved together as one coherent design from day one.",
  },
  {
    q: "Why work with one studio instead of separate consultants?",
    a: "One studio means one drawing set and one intent. Your exterior architect, interior designer, and landscape planner are never working at cross-purposes, preventing costly mismatches on site.",
  },
  {
    q: "What types of projects do you take on in Malawi?",
    a: "We design residential homes, multi-unit apartments, commercial developments, institutional campuses, executive office interiors, and landscape masterplans across Lilongwe, Blantyre, Mzuzu, Balaka, and beyond.",
  },
  {
    q: "How do I start a project with Ruled Lines Studio?",
    a: "Reach us via our Contact page, call +265 991 664 223 or +265 882 011 965, or message us on WhatsApp at +265 985 555 854 to schedule an initial site and brief consultation.",
  },
];

export default function AboutFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-24 px-5 md:px-10 bg-[#F6F5F1] border-t border-black/8">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00]">
            FAQ
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
            Questions about how we work
          </h2>
          <p className="mt-3 text-sm text-[#52504B] leading-relaxed">
            Everything you need to know about our 360 design process, team, and
            studio workflow in Lilongwe, Malawi.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-black/10 border-y border-black/10">
          {ABOUT_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#0A0A0A] group-hover:text-[#FF4D00] transition-colors">
                    {item.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] group-hover:border-[#FF4D00] group-hover:text-[#FF4D00] transition-colors">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 pr-12 text-sm text-[#52504B] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
