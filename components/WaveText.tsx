"use client";

import { useEffect, useState, type CSSProperties } from "react";

export default function WaveText({
  text,
  scrollWave = false,
  className = "",
}: {
  text: string;
  scrollWave?: boolean;
  className?: string;
}) {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    if (!scrollWave) return;
    let timeoutId: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setScrolling(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setScrolling(false), 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [scrollWave]);

  return (
    <span
      className={`inline-flex whitespace-pre ${
        scrolling ? "wave-active" : ""
      } ${className}`}
    >
      {text.split("").map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="wave-char"
          style={{ "--char-delay": `${idx * 22}ms` } as CSSProperties}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
