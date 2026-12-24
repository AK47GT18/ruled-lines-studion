"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import WaveText from "@/components/WaveText";

const HERO_SLIDES = [
  {
    slug: "area-43-5-bedroom-renders",
    headline: "Architecture shaped by ruled lines and light.",
    image: "/images/projects/area-43-5-bedroom-renders/01.webp",
    alt: "AREA 43 5 BEDROOM RENDERS contemporary residence in Lilongwe, Malawi",
  },
  {
    slug: "p-and-l-kusani-chitedze-4-bedroom-house",
    headline: "We design the whole — interior, exterior, landscape, and boundary.",
    image: "/images/projects/p-and-l-kusani-chitedze-4-bedroom-house/01.webp",
    alt: "P & L Kusani Chitedze 4 Bedroom House indoor-outdoor timber deck and folding glass",
  },
  {
    slug: "commercial-building-in-area-43",
    headline: "Designed to be seen from every angle.",
    image: "/images/projects/commercial-building-in-area-43/02.webp",
    alt: "COMMERCIAL BUILDING IN AREA 43 geometric lattice facade in Lilongwe, Malawi",
  },
  {
    slug: "bridget-area-43-4-bedroom-house-images",
    headline: "Where the fence gets as much thought as the façade.",
    image: "/images/projects/bridget-area-43-4-bedroom-house-images/01.webp",
    alt: "Bridget Area 43 4 Bedroom House cantilevered upper balcony and stone column",
  },
  {
    slug: "illusions-final-images",
    headline: "Spaces built to provoke a reaction, not pass a glance.",
    image: "/images/projects/illusions-final-images/01.webp",
    alt: "ILLUSIONS FINAL IMAGES sculptural courtyard entrance and timber screen",
  },
  {
    slug: "area-43-5-bedroom-renders",
    headline: "Precision in every direction across Malawi.",
    image: "/images/projects/area-43-5-bedroom-renders/14.webp",
    alt: "AREA 43 5 BEDROOM RENDERS daytime corner elevation in Lilongwe, Malawi",
  },
];

export default function HeroShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => {
        setPrevSlide(current);
        return (current + 1) % HERO_SLIDES.length;
      });
    }, 9500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="relative w-full overflow-hidden bg-[#0A0A0A] sm:h-[96vh] sm:min-h-[680px]">
      {/* Image Viewport: 16:10 Full-Width Uncropped on Mobile, Full-Bleed 96vh on Desktop */}
      <div className="relative aspect-[16/10] w-full sm:aspect-auto sm:absolute sm:inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeSlide;
          const isPrevious = idx === prevSlide && prevSlide !== activeSlide;
          if (!isCurrent && !isPrevious) return null;

          return (
            <div
              key={slide.image}
              className={`absolute inset-0 ${
                isCurrent ? "z-10 animate-shutter-wipe" : "z-[5] opacity-100"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                quality={95}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* Scrim: Subtle Top Contrast on Mobile, Full Top & Bottom Scrim on Desktop */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/20 sm:from-black/55 sm:via-black/15 sm:to-black/80 pointer-events-none" />
      </div>

      {/* Mobile Split Content Below Image (Zero Overlap, Full Image Visible) */}
      <div className="relative z-20 px-5 pt-6 pb-8 bg-[#0A0A0A] sm:hidden">
        <h1
          key={`mobile-${current.slug}-${activeSlide}`}
          className="animate-reveal font-display font-semibold tracking-[-0.035em] leading-[1.06] text-3xl text-white"
        >
          {current.headline}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href="#process"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-5 py-2.5 font-body text-xs font-medium text-white hover:bg-[#E04400] transition-colors active:scale-95"
          >
            <WaveText text="Watch Build Sequence" />
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-4 py-2.5 font-body text-xs font-medium text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
          >
            <WaveText text="All Projects" />
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Desktop Foreground Headline */}
      <div className="hidden sm:block absolute inset-x-0 bottom-20 px-5 md:px-10 z-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <h1
              key={`${current.slug}-${activeSlide}`}
              className="animate-reveal font-display font-semibold tracking-[-0.035em] leading-[1.02] text-5xl md:text-6xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
            >
              {current.headline}
            </h1>
          </div>
        </div>
      </div>

      {/* Desktop Bottom-Center Architectural Notch Cutout with Scroll-Wave CTAs */}
      <div className="hidden sm:flex absolute bottom-0 left-1/2 -translate-x-1/2 z-30 bg-white rounded-t-[24px] px-4 pt-3 pb-1 items-center gap-2 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <a
          href="#process"
          className="group inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-5 py-2 font-body text-xs font-medium text-white hover:bg-[#E04400] transition-colors active:scale-95"
        >
          <WaveText text="Watch Build Sequence" scrollWave />
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[#F6F5F1] px-4 py-2 font-body text-xs font-medium text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
        >
          <WaveText text="All Projects" scrollWave />
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
