"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

interface GalleryItem {
  src: string;
  caption: string;
}

export default function ProjectGallery({
  images,
  title,
}: {
  images: GalleryItem[];
  title: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = images[activeIdx] ?? images[0];
  const next = () => setActiveIdx((prev) => (prev + 1) % images.length);
  const prev = () =>
    setActiveIdx((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="py-16 md:py-24 px-5 md:px-10 bg-white border-t border-black/8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-1">
              Project Gallery
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0A0A0A]">
              {title} — Spaces & Details
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-body text-xs font-semibold text-[#66645E] mr-2">
              0{activeIdx + 1} / 0{images.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous gallery image"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next gallery image"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Active Gallery Frame (Shorter Editorial Height) */}
        <div className="relative h-[280px] sm:h-[380px] w-full rounded-[24px] overflow-hidden bg-[#0A0A0A] group">
          <Image
            src={current.src}
            alt={current.caption}
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand image fullscreen"
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-[#0A0A0A] hover:bg-[#FF4D00] hover:text-white transition-colors"
          >
            <Expand className="h-4 w-4" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="font-body text-xs font-semibold text-[#FF4D00]">
              0{activeIdx + 1}
            </span>
            <p className="font-display text-lg sm:text-xl font-medium mt-0.5">
              {current.caption}
            </p>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {images.map((img, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative h-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all ${
                  selected
                    ? "border-[#FF4D00] scale-[1.02]"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen project gallery"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen gallery"
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#FF4D00] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative w-full max-w-6xl h-[70vh]">
            <Image
              src={current.src}
              alt={current.caption}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-5 flex items-center gap-6 text-white">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-white/25 px-4 py-2 text-xs hover:border-[#FF4D00]"
            >
              Prev
            </button>
            <span className="text-sm text-white/80">{current.caption}</span>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-white/25 px-4 py-2 text-xs hover:border-[#FF4D00]"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
