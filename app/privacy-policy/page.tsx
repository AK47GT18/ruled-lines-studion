import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Ruled Lines Studio, Malawi",
  description:
    "How Ruled Lines Studio in Lilongwe, Malawi collects, protects, and uses project inquiry data and essential cookies.",
};

const PRIVACY_SECTIONS = [
  {
    id: "data-collection",
    num: "01",
    title: "Information We Collect",
    body: "When you submit an architectural inquiry on our Contact Us page, we collect your name, company name (if provided), email address, phone number, estimated project budget, and site brief details.",
  },
  {
    id: "how-we-use",
    num: "02",
    title: "How We Use Your Information",
    body: "Your inquiry data is used exclusively by Ruled Lines Studio principals and project architects in Lilongwe, Malawi to evaluate project feasibility, prepare fee proposals, and communicate with you regarding your commission.",
  },
  {
    id: "cookies",
    num: "03",
    title: "Essential Cookies & Local Storage",
    body: "We store a minimal preference flag in your browser to remember your cookie consent choice and ensure smooth 3D WebGL massing and page transition performance. We do not sell or share your browsing data with third-party advertisers.",
  },
  {
    id: "data-security",
    num: "04",
    title: "Data Retention & Security",
    body: "Project briefs and CAD feasibility records are stored securely and retained only for as long as necessary to fulfill architectural consultation or active project delivery obligations.",
  },
  {
    id: "your-rights",
    num: "05",
    title: "Your Rights & Contact",
    body: "You may request access to, correction of, or deletion of any personal information you have shared with Ruled Lines Studio at any time by emailing ruledlinesstudio@gmail.com.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* Architectural Sub-Hero */}
        <section className="relative h-[46vh] min-h-[340px] max-h-[480px] w-full overflow-hidden bg-[#0A0A0A]">
          <Image
            src="/images/build-02-plan.jpg"
            alt="Ruled Lines Studio architectural plan review"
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
              Privacy Policy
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
                aria-label="Privacy policy table of contents"
                className="flex flex-col divide-y divide-black/10 border-y border-black/10"
              >
                {PRIVACY_SECTIONS.map((s) => (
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
                  href="/terms-and-conditions"
                  className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#FF4D00] underline underline-offset-4"
                >
                  Read Terms & Conditions →
                </Link>
              </div>
            </aside>

            {/* Right Legal Content */}
            <div className="lg:col-span-8 divide-y divide-black/10 border-t border-black/10">
              {PRIVACY_SECTIONS.map((s) => (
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
