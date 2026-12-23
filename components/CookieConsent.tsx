"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "ruled_lines_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      const timer = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:max-w-md rounded-2xl bg-[#0A0A0A] text-white p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] border border-white/15 animate-reveal"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00]">
          Cookies & Privacy
        </div>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Dismiss cookie notice"
          className="text-white/60 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
        Ruled Lines Studio uses essential cookies to ensure smooth navigation
        and 3D BIM previews. Read our{" "}
        <Link
          href="/privacy-policy"
          className="text-white underline underline-offset-4 hover:text-[#FF4D00]"
        >
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/terms-and-conditions"
          className="text-white underline underline-offset-4 hover:text-[#FF4D00]"
        >
          Terms
        </Link>
        .
      </p>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="rounded-full bg-[#FF4D00] px-4 py-2 font-body text-xs font-semibold text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="rounded-full border border-white/25 px-4 py-2 font-body text-xs font-medium text-white/85 hover:border-white transition-colors"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
