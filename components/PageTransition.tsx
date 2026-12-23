"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="relative">
      {/* Architectural Orange/Black Curtain Sweep on Page Switch */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] bg-[#0A0A0A] animate-route-curtain"
      >
        <div className="absolute bottom-0 inset-x-0 h-1 bg-[#FF4D00]" />
      </div>

      {/* Page Content Curtain + Blur-to-Focus Reveal */}
      <div className="animate-page-enter">{children}</div>
    </div>
  );
}
