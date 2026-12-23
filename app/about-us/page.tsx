import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CountUp from "@/components/CountUp";

export const metadata: Metadata = {
  title: "About Us — Ruled Lines Studio",
  description:
    "Founded in 2008, Ruled Lines Studio unites architecture, spatial engineering, and interior craft into enduring monolithic residences.",
};

const TEAM_MEMBERS = [
  {
    name: "Marcus Lindqvist",
    role: "Founding Principal · Lead Architect",
    image: "/images/team-1.jpg",
  },
  {
    name: "Sora Takahashi",
    role: "Partner · Structural Engineering",
    image: "/images/team-2.jpg",
  },
  {
    name: "Claire Moreau",
    role: "Director · Interior Architecture",
    image: "/images/team-3.jpg",
  },
  {
    name: "Julian Park",
    role: "Senior Project Architect",
    image: "/images/team-4.jpg",
  },
  {
    name: "Amara Okafor",
    role: "Lead BIM & 3D Massing",
    image: "/images/team-5.jpg",
  },
  {
    name: "Mateo Alvarez",
    role: "Structural Detailing Engineer",
    image: "/images/team-6.jpg",
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* 01 // Full-Bleed Architectural Hero Banner (Image 2 1-1) */}
        <section className="relative h-[58vh] min-h-[420px] max-h-[620px] w-full overflow-hidden bg-[#0A0A0A]">
          <Image
            src="/images/studio-desk.jpg"
            alt="Ruled Lines Studio architectural drafting table"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/60" />
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 flex items-center justify-center">
            <h1 className="font-display font-semibold tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white text-center select-none">
              Ruled Lines
            </h1>
          </div>
        </section>

        {/* 02 // About Split Block with Small Square Photo + 2 Pillars (Image 2 1-1) */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-white">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#66645E]">
                  About
                </span>
              </div>

              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.16] text-[#0A0A0A] max-w-2xl">
                  Built To Sculpt Enduring Space, Our Studio Brings Precision
                  Architecture Into A Clearer, More Modern Form.
                </h2>

                <div className="mt-6">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center rounded-full bg-[#0A0A0A] px-6 py-2.5 font-body text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
                  >
                    Book a Consultation
                  </Link>
                </div>

                {/* Hairline Divider + Square Photo & 2 Pillars */}
                <div className="mt-12 pt-10 border-t border-black/10 grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
                  <div className="sm:col-span-4">
                    <div className="relative aspect-square w-36 sm:w-40 rounded-2xl overflow-hidden bg-[#F6F5F1]">
                      <Image
                        src="/images/build-02-plan.jpg"
                        alt="Drafting architectural plans"
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <Compass className="h-5 w-5 text-[#FF4D00] mb-3" />
                      <h3 className="font-display text-base font-semibold text-[#0A0A0A]">
                        Rooted In Precision
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                        Our mission is to resolve geometry, solar orientation,
                        and structural spans in 3D BIM before a single slab is
                        poured.
                      </p>
                    </div>

                    <div>
                      <Layers className="h-5 w-5 text-[#FF4D00] mb-3" />
                      <h3 className="font-display text-base font-semibold text-[#0A0A0A]">
                        Built For Permanence
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                        Our vision unites board-formed concrete, blackened
                        steel, and warm cedar into residences that age with
                        quiet authority.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 // Staggered Alabaster Bento Block (Image 2 1-1) */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-[#F6F5F1]">
          <div className="mx-auto max-w-[1400px]">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] max-w-sm mb-12">
              Modern Architecture Made Clear
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* Row 1: Center-aligned White Card + Photo Card */}
              <div className="md:col-span-4 hidden md:block" />
              <div className="md:col-span-4 rounded-2xl bg-white p-7 flex flex-col justify-between min-h-[260px] border border-black/6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F5F1] text-[#FF4D00] font-display text-sm font-semibold">
                  01
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
                    Electronic CAD & BIM
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                    Interactive floor plans and digital twin models let clients
                    experience every room before construction.
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 relative min-h-[260px] rounded-2xl overflow-hidden bg-white">
                <Image
                  src="/images/build-04-3d.jpg"
                  alt="Modern timber and concrete living space"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Row 2: White Card + Photo Card + White Card */}
              <div className="md:col-span-4 rounded-2xl bg-white p-7 flex flex-col justify-between min-h-[260px] border border-black/6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F5F1] text-[#FF4D00] font-display text-sm font-semibold">
                  02
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
                    Structural Cantilevers
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                    In-house structural engineering enables column-free spans
                    and crisp horizontal roof overhangs.
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 relative min-h-[260px] rounded-2xl overflow-hidden bg-white">
                <Image
                  src="/images/project-01.jpg"
                  alt="Cantilevered limestone villa"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-4 rounded-2xl bg-white p-7 flex flex-col justify-between min-h-[260px] border border-black/6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F5F1] text-[#FF4D00] font-display text-sm font-semibold">
                  03
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
                    Calibrated Daylight
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                    Every courtyard and skylight is tuned to solar angles and
                    2700K evening warmth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 // Full-Bleed Architectural Statement Band (Image 2 1-1) */}
        <section className="relative h-[56vh] min-h-[400px] max-h-[580px] w-full overflow-hidden bg-[#0A0A0A]">
          <Image
            src="/images/hero-house.jpg"
            alt="Twilight architectural residence"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 pb-12 flex items-end">
            <p className="font-display text-xl sm:text-3xl font-medium text-white max-w-xl leading-snug">
              Built to endure for generations, our studio unites concrete,
              steel, and light into calm living instruments.
            </p>
          </div>
        </section>

        {/* 05 // Centered Trio + Statement (Image 2 1-1) */}
        <section className="py-20 md:py-24 px-5 md:px-10 bg-white border-b border-black/8">
          <div className="mx-auto max-w-[1400px] flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="relative h-28 w-20 sm:h-36 sm:w-28 rounded-2xl overflow-hidden bg-[#F6F5F1] -rotate-3 shadow-md">
                <Image
                  src="/images/build-01-site.jpg"
                  alt="Foundation concrete"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
              <div className="relative h-32 w-24 sm:h-44 sm:w-32 rounded-2xl overflow-hidden bg-[#F6F5F1] z-10 shadow-xl border-2 border-white">
                <Image
                  src="/images/build-05-finished.jpg"
                  alt="Completed residence"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
              <div className="relative h-28 w-20 sm:h-36 sm:w-28 rounded-2xl overflow-hidden bg-[#F6F5F1] rotate-3 shadow-md">
                <Image
                  src="/images/build-03-frame.jpg"
                  alt="Steel curtain wall"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] max-w-lg">
              We craft <CountUp end={64} suffix="+" /> bespoke residences with
              millimeter precision
            </h2>
            <p className="mt-3 text-sm text-[#52504B] max-w-md">
              18 years of architectural practice, 11 design awards, and 16
              dedicated architects, engineers, and makers.
            </p>
            <Link
              href="/projects"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0A0A0A] px-6 py-2.5 font-body text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
            >
              Explore Our Work
            </Link>
          </div>
        </section>

        {/* 06 // Our Team — 4x2 8-Tile Bento Grid (1-1 Image 3 gola.io/HALSA) */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-white">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Tile 1: Intro Card (Pure White with Hairline Border) */}
              <div className="rounded-[20px] border border-black/10 bg-white p-7 flex flex-col justify-between min-h-[340px]">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                  Our
                  <span className="block">Team</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#52504B] leading-relaxed">
                  Dedicated architects, structural engineers, and interior
                  specialists shaping monolithic spaces with discipline and
                  craft.
                </p>
              </div>

              {/* Tiles 2–7: Portrait Cards (Clean Text over Gradient, No Glass Box) */}
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="group relative rounded-[20px] overflow-hidden bg-[#0A0A0A] min-h-[340px]"
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <div className="font-display text-base font-semibold">
                      {member.name}
                    </div>
                    <div className="font-body text-xs text-white/75 mt-0.5">
                      {member.role}
                    </div>
                  </div>
                </div>
              ))}

              {/* Tile 8: Join the Team Accent Card */}
              <div className="rounded-[20px] bg-[#0A0A0A] text-white p-7 flex flex-col justify-between min-h-[340px]">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                    Join the
                    <span className="block text-[#FF4D00]">Team</span>
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    We are always looking for talented architects, BIM
                    specialists, and structural engineers in Lilongwe, Malawi.
                  </p>
                </div>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center w-full rounded-full bg-white py-2.5 font-body text-xs font-semibold text-[#0A0A0A] hover:bg-[#FF4D00] hover:text-white transition-colors"
                >
                  Join Now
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
