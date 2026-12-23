"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import WaveText from "@/components/WaveText";

const HERO_SLIDES = [
  {
    slug: "kuro-courtyard-pavilion",
    headline: "Architecture shaped by ruled lines and light.",
    image: "/images/hero-house.jpg",
    alt: "Kuro Courtyard Pavilion cantilevered residence in Lilongwe, Malawi",
  },
  {
    slug: "limestone-pool-villa",
    headline: "Monolithic planes in limestone and glass.",
    image: "/images/project-01.jpg",
    alt: "Mangochi Lakefront Villa cantilevered roof slab on Lake Malawi",
  },
  {
    slug: "ridge-coastal-terrace",
    headline: "Cantilevered terraces anchored to the ridge.",
    image: "/images/build-05-finished.jpg",
    alt: "Nyika Ridge Terrace modern residence in Mzuzu, Malawi",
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
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#0A0A0A]">
      {/* Architectural Clip-Shutter Slider (prevSlide stays mounted underneath so zero blink) */}
      {HERO_SLIDES.map((slide, idx) => {
        const isCurrent = idx === activeSlide;
        const isPrevious = idx === prevSlide && prevSlide !== activeSlide;

        return (
          <div
            key={slide.slug}
            className={`absolute inset-0 ${
              isCurrent
                ? "z-10 animate-shutter-wipe"
                : isPrevious
                  ? "z-[5] opacity-100"
                  : "z-0 opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              loading="eager"
              quality={78}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        );
      })}

      {/* Top & Bottom Scrim for Transparent Nav & Mobile Text Contrast */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/55 via-black/15 to-black/80 pointer-events-none" />

      {/* Foreground Headline — Always Visible Above Mobile Notch */}
      <div className="absolute inset-x-0 bottom-28 sm:bottom-20 px-5 md:px-10 z-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <h1
              key={current.slug}
              className="animate-reveal font-display font-semibold tracking-[-0.035em] leading-[1.02] text-4xl sm:text-5xl md:text-6xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
            >
              {current.headline}
            </h1>
          </div>
        </div>
      </div>

      {/* Bottom-Center Architectural Notch Cutout with Scroll-Wave CTAs */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 bg-white rounded-t-[24px] px-4 pt-3 pb-1 flex items-center gap-2 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <a
          href="#process"
          className="group inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-5 py-2 font-body text-xs font-medium text-white hover:bg-[#E04400] transition-colors active:scale-95"
        >
          <WaveText text="Watch Build Sequence" scrollWave />
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <Link
          href="/projects"
          className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F6F5F1] px-4 py-2 font-body text-xs font-medium text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
        >
          <WaveText text="All Projects" scrollWave />
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
