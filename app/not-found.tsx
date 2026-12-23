import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-white text-[#0A0A0A] flex flex-col items-center justify-center px-6 py-12 overflow-hidden relative bg-ruled-grid-light">
      {/* Massive 404 Number */}
      <div className="font-display font-semibold tracking-[-0.05em] leading-[0.82] text-[28vw] sm:text-[22vw] md:text-[18rem] text-[#0A0A0A] select-none">
        4<span className="text-[#FF4D00]">0</span>4
      </div>

      {/* Creative Cartoon Crane & Drafting Board with Dotted Lines & Dimension Arrows */}
      <div className="w-full max-w-xl my-4">
        <svg
          viewBox="0 0 640 240"
          className="w-full h-auto"
          role="img"
          aria-label="Cartoon crane and drafting board with dotted dimension arrows"
        >
          {/* Dotted Architectural Dimension Guides & Arrows */}
          <line
            x1="40"
            y1="38"
            x2="600"
            y2="38"
            stroke="#FF4D00"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <polygon points="40,38 52,32 52,44" fill="#FF4D00" />
          <polygon points="600,38 588,32 588,44" fill="#FF4D00" />
          <circle cx="320" cy="38" r="5" fill="#FF4D00" />

          {/* Drafting Board (Left) */}
          <rect
            x="70"
            y="148"
            width="200"
            height="14"
            rx="4"
            fill="#0A0A0A"
          />
          <line
            x1="95"
            y1="162"
            x2="85"
            y2="215"
            stroke="#0A0A0A"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="245"
            y1="162"
            x2="255"
            y2="215"
            stroke="#0A0A0A"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Unrolled Blueprint with Dotted Lines */}
          <polygon
            points="92,148 248,148 232,102 108,102"
            fill="#FFFFFF"
            stroke="#0A0A0A"
            strokeWidth="2.5"
          />
          <line
            x1="128"
            y1="125"
            x2="212"
            y2="125"
            stroke="#FF4D00"
            strokeWidth="2.5"
            strokeDasharray="5 5"
          />
          <circle cx="128" cy="125" r="4" fill="#0A0A0A" />
          <circle cx="212" cy="125" r="4" fill="#0A0A0A" />

          {/* Cartoon Tower Crane (Right) */}
          <rect x="448" y="64" width="18" height="150" fill="#0A0A0A" />
          <rect x="432" y="206" width="50" height="12" rx="3" fill="#FF4D00" />
          {/* Crane Boom */}
          <rect x="310" y="64" width="230" height="14" fill="#0A0A0A" />
          <rect x="510" y="56" width="32" height="22" rx="3" fill="#FF4D00" />
          {/* Dotted Cable & Missing Block */}
          <line
            x1="345"
            y1="78"
            x2="345"
            y2="132"
            stroke="#0A0A0A"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <path
            d="M337,132 Q345,146 353,132"
            fill="none"
            stroke="#FF4D00"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="315"
            y="148"
            width="60"
            height="42"
            rx="4"
            fill="none"
            stroke="#FF4D00"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <text
            x="345"
            y="174"
            textAnchor="middle"
            fill="#0A0A0A"
            fontSize="16"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ?
          </text>
        </svg>
      </div>

      <p className="font-display text-lg sm:text-xl font-medium text-[#0A0A0A] text-center">
        This blueprint coordinate could not be found.{" "}
        <Link
          href="/"
          className="text-[#FF4D00] underline underline-offset-4 hover:text-[#0A0A0A] transition-colors"
        >
          Return to Ruled Lines Studio
        </Link>
      </p>
    </main>
  );
}
