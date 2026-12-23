"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const SERVICE_ITEMS = [
  {
    num: "01",
    title: "Architectural Design",
    deliverables: "Feasibility, Concept Massing, Schematic & Design Development",
    detail:
      "Full architectural authorship from initial site walk and zoning analysis through schematic design, physical scale modeling, and comprehensive construction documentation.",
  },
  {
    num: "02",
    title: "Electronic CAD & 3D BIM",
    deliverables: "Revit / Rhino BIM, Interactive Floor Plans, Solar Studies",
    detail:
      "Every millimeter is coordinated in 3D before breaking ground. Clients explore interactive floor plans, daylight simulations, and real-time massing models throughout design.",
  },
  {
    num: "03",
    title: "Spatial & Structural Engineering",
    deliverables: "Steel Cantilevers, Post-Tensioned Concrete, Seismic Detailing",
    detail:
      "Integrated structural engineering enables dramatic 6m+ column-free overhangs, razor-thin slab edges, and seamless glass-to-concrete junctions.",
  },
  {
    num: "04",
    title: "Interior Architecture",
    deliverables: "Custom Millwork, Stone Specification, 2700K Lighting",
    detail:
      "Holistic interior environments featuring board-formed concrete surfaces, smoked oak cabinetry, honed basalt hearths, and concealed architectural cove lighting.",
  },
  {
    num: "05",
    title: "Landscape & Site Integration",
    deliverables: "Reflecting Pools, Hardscaping, Native Ecology",
    detail:
      "Courtyards, basalt terraces, and perimeter water planes designed simultaneously with the building envelope so indoor and outdoor horizons read as one.",
  },
];

export default function ServicesAccordion() {
  const [openNum, setOpenNum] = useState<string>("01");

  return (
    <div className="divide-y divide-black/12 border-y border-black/12">
      {SERVICE_ITEMS.map((item) => {
        const isOpen = openNum === item.num;
        return (
          <div key={item.num}>
            <button
              type="button"
              onClick={() => setOpenNum(isOpen ? "" : item.num)}
              aria-expanded={isOpen}
              className="w-full py-6 flex items-center justify-between gap-4 text-left group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                <span className="font-mono-tech text-xs text-[#FF4D00]">
                  {item.num}
                </span>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-semibold text-[#0A0A0A] group-hover:text-[#FF4D00] transition-colors">
                    {item.title}
                  </div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#66645E] mt-1">
                    {item.deliverables}
                  </div>
                </div>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] group-hover:border-[#FF4D00]">
                {isOpen ? (
                  <Minus className="h-4 w-4 text-[#FF4D00]" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="pb-6 sm:pl-12 pr-8 text-sm sm:text-base text-[#52504B] leading-relaxed max-w-3xl">
                {item.detail}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
