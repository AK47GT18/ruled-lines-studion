"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import WaveText from "@/components/WaveText";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const hasFullBleedHero =
    pathname === "/" ||
    pathname === "/about-us" ||
    pathname === "/services" ||
    pathname === "/terms-and-conditions" ||
    pathname === "/privacy-policy" ||
    (pathname.startsWith("/projects/") && pathname !== "/projects");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparentOverHero = hasFullBleedHero && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        transparentOverHero
          ? "bg-transparent py-5"
          : "bg-white/95 backdrop-blur-xl border-b border-black/8 py-3.5"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] rounded-sm shrink-0"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-[6px] transition-colors ${
              transparentOverHero
                ? "bg-white/15 backdrop-blur-md border border-white/25 text-white group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00]"
                : "bg-[#0A0A0A] text-white group-hover:bg-[#FF4D00]"
            }`}
          >
            <span className="h-4 w-[2px] bg-[#FF4D00] group-hover:bg-white transition-colors" />
            <span className="ml-1 h-4 w-[2px] bg-white" />
            <span className="ml-1 h-2 w-[2px] bg-white/70 self-end mb-2" />
          </span>
          <div className="flex items-center gap-2.5">
            <span
              className={`font-display font-semibold text-[16px] tracking-[-0.02em] transition-colors ${
                transparentOverHero ? "text-white" : "text-[#0A0A0A]"
              }`}
            >
              Ruled Lines
            </span>
            <span
              className={`hidden sm:inline-block h-3.5 w-[1px] transition-colors ${
                transparentOverHero ? "bg-white/30" : "bg-black/15"
              }`}
            />
            <span
              className={`hidden sm:inline-block font-body text-xs font-medium tracking-[0.06em] transition-colors ${
                transparentOverHero ? "text-white/80" : "text-[#66645E]"
              }`}
            >
              Studio
            </span>
          </div>
        </Link>

        {/* Centered Pill-Button Selection Navigation */}
        <nav
          aria-label="Primary"
          className={`hidden lg:flex items-center gap-1 rounded-full p-1 transition-all duration-300 ${
            transparentOverHero
              ? "bg-black/25 backdrop-blur-xl border border-white/20"
              : "bg-white border border-black/10 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
          }`}
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 font-body text-[13px] transition-all duration-300 ease-out active:scale-95 ${
                  isActive
                    ? "bg-[#FF4D00] text-white font-semibold shadow-sm scale-[1.02]"
                    : transparentOverHero
                      ? "text-white/85 hover:text-white hover:bg-white/10 font-medium"
                      : "text-[#0A0A0A]/75 hover:text-[#0A0A0A] hover:bg-black/5 font-medium"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Split-Circle CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact-us"
            className={`hidden sm:inline-flex items-center gap-2.5 rounded-full pl-4 pr-1.5 py-1.5 font-body text-xs font-medium transition-all duration-200 group active:scale-95 ${
              transparentOverHero
                ? "bg-white text-[#0A0A0A] hover:bg-white/90"
                : "bg-[#0A0A0A] text-white hover:bg-[#1C1C1F]"
            }`}
          >
            <WaveText text="Start a Project" scrollWave />
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF4D00] text-white transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              transparentOverHero
                ? "border-white/30 text-white hover:border-[#FF4D00]"
                : "border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00]"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-black/8 bg-white px-5 py-6 shadow-xl">
          <div className="flex flex-col gap-2.5">
            {NAV_LINKS.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-full px-4 py-3 font-display text-base font-medium transition-all ${
                    isActive
                      ? "bg-[#FF4D00] text-white font-semibold"
                      : "text-[#0A0A0A] hover:bg-black/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-body text-xs font-semibold ${
                      isActive ? "text-white" : "text-[#FF4D00]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-3 font-body text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
