"use client";

import Link from "next/link";

export default function ErrorPage({
  retry,
  reset,
}: {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}) {
  const handleRetry = () => {
    if (retry) retry();
    else if (reset) reset();
    else window.location.reload();
  };

  return (
    <main className="min-h-screen w-full bg-[#0A0A0A] text-white flex flex-col items-center justify-center px-6 py-12 overflow-hidden relative">
      {/* Massive 500 Number */}
      <div className="font-display font-semibold tracking-[-0.05em] leading-[0.82] text-[28vw] sm:text-[22vw] md:text-[18rem] text-white select-none">
        5<span className="text-[#FF4D00]">0</span>0
      </div>

      {/* Creative Cartoon Drafting Board & Crane Structural Alert */}
      <div className="w-full max-w-xl my-4">
        <svg
          viewBox="0 0 640 220"
          className="w-full h-auto"
          role="img"
          aria-label="Cartoon drafting board with dotted dimension arrows indicating structural error 500"
        >
          <line
            x1="50"
            y1="36"
            x2="590"
            y2="36"
            stroke="#FF4D00"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <polygon points="50,36 62,30 62,42" fill="#FF4D00" />
          <polygon points="590,36 578,30 578,42" fill="#FF4D00" />

          {/* Tilted Cartoon Drafting Table */}
          <g transform="rotate(-4 320 140)">
            <rect
              x="160"
              y="110"
              width="320"
              height="16"
              rx="4"
              fill="#FFFFFF"
            />
            <polygon
              points="190,110 450,110 420,66 220,66"
              fill="#151519"
              stroke="#FF4D00"
              strokeWidth="2.5"
              strokeDasharray="5 5"
            />
            <circle cx="320" cy="88" r="10" fill="#FF4D00" />
            <line
              x1="200"
              y1="126"
              x2="185"
              y2="190"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="440"
              y1="126"
              x2="455"
              y2="190"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      <p className="font-display text-lg sm:text-xl font-medium text-white/85 text-center">
        Structural computation interrupted.{" "}
        <button
          type="button"
          onClick={handleRetry}
          className="text-[#FF4D00] underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
        >
          Reload blueprint
        </button>{" "}
        or{" "}
        <Link
          href="/"
          className="text-white underline underline-offset-4 hover:text-[#FF4D00] transition-colors"
        >
          return home
        </Link>
        .
      </p>
    </main>
  );
}
