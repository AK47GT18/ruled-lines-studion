"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export default function WaveText({
  text,
  scrollWave = false,
  className = "",
}: {
  text: string;
  scrollWave?: boolean;
  className?: string;
}) {
  const [scrollPhase, setScrollPhase] = useState<number | null>(null);
  const rafRef = useRef<number>(0);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!scrollWave) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setScrollPhase(window.scrollY * 0.05);
      });

      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => {
        setScrollPhase(null);
      }, 180);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, [scrollWave]);

  return (
    <span className={`inline-flex whitespace-pre ${className}`}>
      {text.split("").map((char, idx) => {
        const yOffset =
          scrollPhase !== null
            ? Math.sin(scrollPhase - idx * 0.45) * 4.5
            : 0;

        return (
          <span
            key={`${char}-${idx}`}
            className="wave-char"
            style={
              {
                "--char-delay": `${idx * 22}ms`,
                transform:
                  scrollPhase !== null
                    ? `translate3d(0, ${yOffset.toFixed(2)}px, 0)`
                    : undefined,
              } as CSSProperties
            }
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}
