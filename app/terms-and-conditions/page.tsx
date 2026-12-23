import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions — Ruled Lines Studio, Malawi",
  description:
    "Terms of service, architectural intellectual property, and engagement terms for Ruled Lines Studio in Lilongwe, Malawi.",
};

const SECTIONS = [
  {
    id: "engagement",
    num: "01",
    title: "Architectural Services & Engagement",
    body: "Ruled Lines Studio provides architectural design, 3D BIM modeling, spatial engineering, and construction administration services from our studio in Area 47, Lilongwe, Malawi. All commissions are governed by a formal written architectural agreement executed prior to schematic design.",
  },
  {
    id: "intellectual-property",
    num: "02",
    title: "Intellectual Property & CAD Drawings",
    body: "All electronic floor plans, 3D massing models, structural details, renders, and specifications displayed on this website or prepared during a commission remain the intellectual property of Ruled Lines Studio unless explicitly transferred in writing.",
  },
  {
    id: "estimates",
    num: "03",
    title: "Project Estimates & Timelines",
    body: "Estimated construction budgets (in MWK) and project delivery timelines presented on this website are indicative only. Final budgets are determined through formal quantity surveying and contractor tendering in Malawi.",
  },
  {
    id: "cookies-privacy",
    num: "04",
    title: "Cookies & Privacy",
    body: "We use essential browser storage and cookies solely to remember your cookie consent preference and ensure smooth 3D WebGL viewport and page transition performance. Submitted inquiry details are used strictly to respond to your architectural brief.",
  },
  {
    id: "governing-law",
    num: "05",
    title: "Governing Law",
    body: "These Terms & Conditions are governed by and construed in accordance with the laws of the Republic of Malawi. Any disputes arising in connection with this website shall be subject to the exclusive jurisdiction of the courts of Malawi.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* Architectural Sub-Hero */}
        <section className="relative h-[46vh] min-h-[340px] max-h-[480px] w-full overflow-hidden bg-[#0A0A0A]">
          <Image
            src="/images/studio-desk.jpg"
            alt="Ruled Lines Studio drafting table in Lilongwe, Malawi"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 pb-12 flex flex-col justify-end">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#FF4D00] mb-2">
              Legal · Lilongwe, Malawi
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-white">
              Terms & Conditions
            </h1>
            <p className="mt-2 text-sm text-white/75">
              Last updated: December 2026 · Ruled Lines Studio
            </p>
          </div>
        </section>

        {/* Left Sticky Table of Contents + Right Content */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-white">
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-4">
                Table of Contents
              </div>
              <nav
                aria-label="Terms table of contents"
                className="flex flex-col divide-y divide-black/10 border-y border-black/10"
              >
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="py-3.5 flex items-center gap-3 font-body text-sm font-medium text-[#0A0A0A]/80 hover:text-[#FF4D00] transition-colors"
                  >
                    <span className="text-xs font-semibold text-[#FF4D00]">
                      {s.num}
                    </span>
                    <span>{s.title}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6">
                <Link
                  href="/privacy-policy"
                  className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#FF4D00] underline underline-offset-4"
                >
                  Read Privacy Policy →
                </Link>
              </div>
            </aside>

            {/* Right Legal Content */}
            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-black/10">
              {SECTIONS.map((s) => (
                <article
                  key={s.id}
                  id={s.id}
                  className="py-8 scroll-mt-28"
                >
                  <div className="font-body text-xs font-semibold text-[#FF4D00] mb-2">
                    {s.num}
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#0A0A0A]">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-base text-[#52504B] leading-relaxed">
                    {s.body}
                  </p>
                </article>
              ))}

              <div className="pt-8">
                <Link
                  href="/contact-us"
                  className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00] underline underline-offset-4"
                >
                  Contact Ruled Lines Studio →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
