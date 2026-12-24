"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".scroll-curtain, .scroll-reveal-card, .scroll-blur-section";

export default function ScrollMotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (elements.length === 0) return;

    // Respect reduced motion immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const el of elements) el.classList.add("in-view");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    // Reveal elements already above the fold immediately without delayed jump
    const viewportCutoff = window.innerHeight * 0.94;
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportCutoff) {
        el.classList.add("in-view");
      } else {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
