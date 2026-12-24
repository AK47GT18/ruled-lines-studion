import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
            src="/images/projects/2-bedroom-and-1-bedroom-semi-detached-in-chileka-blantyr/01.webp"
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
                  Architecture &amp; Design — Lilongwe, Malawi. Precision in
                  every direction. We don&apos;t design fronts; we design
                  wholes—interior, exterior, landscape, and boundary.
                </p>
              </div>

              <ul className="flex items-center gap-3">
                <li>
                  <a
                    href="https://www.facebook.com/ruledlinesstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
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
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/ruledlinesstudio?jplx=M3N6dmNnNHUxMHNn"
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
                    href="https://www.tiktok.com/@yunathearchitect?_r=1&_t=ZS-9CUXXVj8teB"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/265985555854"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
                    </svg>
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
                      href="mailto:ruledlinesstudio@gmail.com"
                      className="font-display text-lg font-medium text-white/85 transition-colors hover:text-[#FF4D00]"
                    >
                      ruledlinesstudio@gmail.com
                    </a>
                  </li>
                </ul>

                <div className="mt-2 space-y-1 font-body text-xs leading-relaxed text-white/65">
                  <p>Area 47, Sector 4, Lilongwe, Malawi</p>
                  <p>+265 991 664 223 · +265 882 011 965</p>
                  <p>WhatsApp: +265 985 555 854</p>
                </div>
              </div>
            </nav>
          </div>

          {/* Bottom Legal & Developer Credit Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 font-body text-xs text-white/65">
            <p>© 2026 Ruled Lines Studio · Precision in every direction</p>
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
              <span className="text-white/75">+265 991 664 223</span>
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
