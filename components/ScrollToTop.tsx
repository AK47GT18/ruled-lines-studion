"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-16 right-5 sm:bottom-20 sm:right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#0A0A0A] text-white shadow-[0_10px_30px_rgba(0,0,0,0.22)] border border-white/15 transition-all duration-300 hover:bg-[#FF4D00] hover:border-[#FF4D00] active:scale-95 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
    </button>
  );
}
