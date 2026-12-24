"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const CLIENT_PROFILES = [
  {
    num: "01",
    shortName: "Homeowners",
    title: "Homeowners Building or Renovating",
    desc: "Who want a home that turns heads and tells a story — not just a house that ticks boxes.",
    image: "/images/client-homeowners.jpg",
    alt: "Cartoon illustration of homeowners reviewing a modern house model and garden fence",
  },
  {
    num: "02",
    shortName: "Developers",
    title: "Business Owners & Developers",
    desc: "Who understand that their space is their brand, and first impressions are made from every angle.",
    image: "/images/client-developers.jpg",
    alt: "Cartoon illustration of business owners and developers reviewing a commercial building model",
  },
  {
    num: "03",
    shortName: "Institutions",
    title: "Institutions & Organisations",
    desc: "Looking for buildings that carry authority, identity, and pride.",
    image: "/images/client-institutions.jpg",
    alt: "Cartoon illustration of institutional leaders in front of a modern civic and school pavilion",
  },
  {
    num: "04",
    shortName: "Upgraders",
    title: "Clients Relocating or Upgrading",
    desc: "Who have waited long enough to finally do it right.",
    image: "/images/client-relocating.jpg",
    alt: "Cartoon illustration of a family relocating with house keys and blueprints",
  },
];

export default function WhoWeWorkWith() {
  const [activeIdx, setActiveIdx] = useState(0);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0.25,
      }
    );

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = CLIENT_PROFILES[activeIdx];

  return (
    <section className="py-20 md:py-28 px-5 md:px-10 bg-[#FAF9F6] border-t border-black/10">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00]">
                Who We Work With
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
              Clients who are done with ordinary
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#52504B] leading-relaxed">
              They want people to walk around their space — not just past it.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 font-body text-xs font-semibold text-white hover:bg-[#FF4D00] transition-colors"
          >
            Start a Commission
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Open Horizontal People Strip (No Cards, Underline Active Indicator) */}
        <div className="flex items-center gap-6 sm:gap-10 overflow-x-auto border-b border-black/12 mb-12">
          {CLIENT_PROFILES.map((client, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={client.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative pb-4 flex items-center gap-3 shrink-0 text-left transition-opacity ${
                  isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                }`}
              >
                <span className="relative h-10 w-10 rounded-full overflow-hidden bg-white">
                  <Image
                    src={client.image}
                    alt={client.shortName}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <div>
                  <span
                    className={`block font-mono-tech text-[10px] font-semibold ${
                      isActive ? "text-[#FF4D00]" : "text-[#66645E]"
                    }`}
                  >
                    {client.num}
                  </span>
                  <span className="font-display text-sm sm:text-base font-semibold text-[#0A0A0A]">
                    {client.shortName}
                  </span>
                </div>
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                    isActive ? "bg-[#FF4D00]" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Open 2-Column Editorial Split: Sticky Cartoon + Hairline Index Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Unboxed Floating Cartoon Illustration */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FAF9F6]">
              {CLIENT_PROFILES.map((client, idx) => (
                <div
                  key={client.num}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                >
                  <Image
                    src={client.image}
                    alt={client.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between font-mono-tech text-xs text-[#66645E]">
              <span className="text-[#FF4D00] font-semibold">
                {current.num} · {current.shortName}
              </span>
              <span>360 Design Client Profile</span>
            </div>
          </div>

          {/* Right: Open Hairline-Divided Client List (No Cards) */}
          <div className="lg:col-span-7 divide-y divide-black/12 border-y border-black/12">
            {CLIENT_PROFILES.map((client, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={client.num}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  data-idx={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="group relative w-full py-7 pl-6 pr-2 text-left flex items-start gap-6 transition-all"
                >
                  <span
                    className={`absolute left-0 top-6 bottom-6 w-[3px] rounded-full transition-colors ${
                      isActive ? "bg-[#FF4D00]" : "bg-transparent"
                    }`}
                  />
                  <span
                    className={`font-display text-2xl sm:text-3xl font-semibold transition-colors shrink-0 ${
                      isActive ? "text-[#FF4D00]" : "text-[#0A0A0A]/25"
                    }`}
                  >
                    {client.num}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`font-display text-xl sm:text-2xl font-semibold transition-colors ${
                        isActive
                          ? "text-[#0A0A0A]"
                          : "text-[#0A0A0A]/55 group-hover:text-[#0A0A0A]"
                      }`}
                    >
                      {client.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm sm:text-base leading-relaxed transition-colors ${
                        isActive ? "text-[#52504B]" : "text-[#66645E]/70"
                      }`}
                    >
                      {client.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
