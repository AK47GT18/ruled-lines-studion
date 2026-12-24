"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface GalleryItem {
  src: string;
  caption: string;
}

const INITIAL_VISIBLE = 6;

export default function ProjectGallery({
  images,
  title,
}: {
  images: GalleryItem[];
  title: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleImages = showAll ? images : images.slice(0, INITIAL_VISIBLE);
  const hasMore = images.length > INITIAL_VISIBLE;

  const isLightboxOpen = lightboxIdx !== null;
  const current = lightboxIdx !== null ? images[lightboxIdx] : null;

  const next = () =>
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev + 1) % images.length
    );
  const prev = () =>
    setLightboxIdx((prev) =>
      prev === null ? 0 : (prev - 1 + images.length) % images.length
    );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? 0 : (p + 1) % images.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((p) =>
          p === null ? 0 : (p - 1 + images.length) % images.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIdx, images.length]);

  return (
    <section className="py-16 md:py-24 px-5 md:px-10 bg-white border-t border-black/8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-1">
              Project Gallery ({images.length} Views)
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0A0A0A]">
              {title} — Spaces &amp; Details
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 font-body text-xs font-semibold text-white hover:bg-[#FF4D00] transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
            View All Images ({images.length})
          </button>
        </div>

        {/* Clickable Image Grid (No Static Main Frame) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleImages.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#F6F5F1] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00]"
            >
              <Image
                src={img.src}
                alt={img.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF4D00]">
                  {String(idx + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
                <p className="font-display text-sm font-medium line-clamp-1 mt-0.5">
                  {img.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Show More / Show Less Toggle */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prevState) => !prevState)}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
            >
              {showAll ? (
                <>
                  Show Less
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="m18 15-6-6-6 6" />
                  </svg>
                </>
              ) : (
                <>
                  Show More ({images.length - INITIAL_VISIBLE} More)
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Forefront Full-Screen Scrollable Lightbox Carousel */}
      {isLightboxOpen && current && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white">
            <div>
              <span className="font-mono-tech text-xs text-[#FF4D00]">
                {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <div className="font-display text-sm sm:text-base font-medium text-white/90">
                {current.caption}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#FF4D00] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          {/* Center Image + Prev/Next Controls */}
          <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#FF4D00] hover:border-[#FF4D00] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
            </button>

            <div className="relative w-full h-[64vh] sm:h-[70vh] max-w-6xl">
              <Image
                key={current.src}
                src={current.src}
                alt={current.caption}
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#FF4D00] hover:border-[#FF4D00] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Scrollable Thumbnail Filmstrip Across All Images */}
          <div className="mx-auto w-full max-w-5xl overflow-x-auto pb-1">
            <div className="flex items-center gap-2.5 w-max mx-auto">
              {images.map((img, idx) => {
                const isActive = idx === lightboxIdx;
                return (
                  <button
                    key={`${img.src}-lb-${idx}`}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      isActive
                        ? "border-[#FF4D00] opacity-100 scale-105"
                        : "border-transparent opacity-50 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.caption}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
