"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".scroll-curtain, .scroll-reveal-card, .scroll-blur-section";

export default function ScrollMotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.02, rootMargin: "120px 0px 80px 0px" }
    );

    for (const el of elements) {
      el.classList.remove("in-view");
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
