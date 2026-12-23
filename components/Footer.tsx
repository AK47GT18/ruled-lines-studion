import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import WaveText from "@/components/WaveText";

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden">
      {/* Orange Commission Banner */}
      <div className="scroll-blur-section bg-[#FF4D00] text-[#0A0A0A] py-16 md:py-20 px-5 md:px-10">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Start a Commission
              </span>
            </div>
            <h2 className="group font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.04] text-[#0A0A0A]">
              <WaveText text="Let’s build something " scrollWave />
              <span className="text-white">
                <WaveText text="enduring together." scrollWave />
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-3 rounded-full bg-[#0A0A0A] px-7 py-4 font-body text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-[#0A0A0A] transition-colors active:scale-95"
            >
              <WaveText text="Book a Consultation" scrollWave />
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Dark Footer — Original Tint & Typography with Barbershop Positioning */}
      <div className="relative isolate w-full overflow-clip bg-[#070708] text-white">
        {/* Background Image + Original Dark Tint */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <Image
            src="/images/hero-house.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/85 to-[#070708]/80" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-16 px-5 pt-20 pb-10 md:px-10 md:pt-28 md:pb-12">
          <div className="flex flex-col gap-14 md:flex-row md:justify-between">
            {/* Far Left: Brand + Tagline, Small About Description, Social Buttons */}
            <div className="flex flex-col justify-between gap-8 md:flex-1">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <Link
                    href="/"
                    className="flex w-fit items-center gap-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                      <span className="h-4 w-[2px] bg-[#FF4D00]" />
                      <span className="ml-1 h-4 w-[2px] bg-white" />
                    </span>
                    <span>Ruled Lines Studio</span>
                  </Link>
                </div>

                <p className="max-w-sm font-body text-sm leading-relaxed text-white/75">
                  An architectural and spatial engineering practice in Lilongwe,
                  Malawi—sculpting monolithic residences in concrete, blackened
                  steel, and natural light.
                </p>
              </div>

              <ul className="flex items-center gap-3">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <rect width="18" height="18" x="3" y="3" rx="4.5" />
                      <circle cx="12" cy="12" r="3.75" />
                      <circle
                        cx="17"
                        cy="7"
                        r="1"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M4.5 3.75h4.5l10.5 16.5H15L4.5 3.75Z" />
                      <path d="M10.676 13.456 4.5 20.25" />
                      <path d="M19.5 3.75 13.324 10.544" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+265999440210"
                    aria-label="Call Studio"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Right Side: 2-Column Navigation & Studio */}
            <nav
              aria-label="Footer"
              className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:flex-1"
            >
              <div className="flex flex-col gap-4">
                <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                  Navigation
                </p>
                <ul className="flex flex-col items-start gap-3">
                  <li>
                    <Link
                      href="/"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about-us"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      Services
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                  Studio & Contact
                </p>
                <ul className="flex flex-col items-start gap-3">
                  <li>
                    <Link
                      href="/contact-us"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms-and-conditions"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy-policy"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <a
                      href="mailto:studio@ruledlines.mw"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      studio@ruledlines.mw
                    </a>
                  </li>
                </ul>

                <div className="mt-2 space-y-1 font-body text-xs leading-relaxed text-white/65">
                  <p>Area 47, Sector 4, Lilongwe, Malawi</p>
                  <p>Mon – Fri · 08:00 – 17:00 CAT</p>
                </div>
              </div>
            </nav>
          </div>

          {/* Bottom Legal & Developer Credit Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 font-body text-xs text-white/65">
            <p>© 2026 Ruled Lines Studio · Malawi</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/terms-and-conditions"
                className="transition-colors hover:text-white underline underline-offset-4"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-white underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              <span className="text-white/75">+265 999 440 210</span>
              <span>
                Developed by{" "}
                <strong className="text-white font-medium">
                  Arthony Kanjira
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
