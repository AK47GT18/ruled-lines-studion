"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="relative">
      {/* Signal Orange & Frosted Blur Curtain Sweep on Page Switch */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] bg-[#FF4D00]/90 backdrop-blur-2xl animate-route-curtain"
      >
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-[#0A0A0A]" />
      </div>

      {/* Page Content Blur-to-Focus Reveal */}
      <div className="animate-page-enter">{children}</div>
    </div>
  );
}
