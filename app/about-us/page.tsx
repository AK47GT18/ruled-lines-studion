import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import AboutFaq from "@/components/AboutFaq";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us — Ruled Lines Studio",
  description:
    "Ruled Lines Studio — Architecture & Design in Lilongwe, Malawi. A full-service 360 design studio resolving interior, exterior, landscape, and boundary as one coherent design.",
};

const TEAM_MEMBERS = [
  {
    name: "Tamanda Yuna Msiska",
    role: "Team Lead",
    image: "/images/Tamanda_Yuna_Msiska_Team_Lead.jpg",
  },
  {
    name: "Justina Botha",
    role: "Project Manager",
    image: "/images/Justina_Botha_Project_Manager.jpg",
  },
  {
    name: "Tayamika Alfazema",
    role: "Site Engineer",
    image: "/images/Tayamika_Alfazema_Site_Engineer.jpg",
  },
  {
    name: "Mercy Simfukwe",
    role: "Accountant",
    image: "/images/Mercy_Simfukwe_Accountant.jpg",
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />

      <main>
        {/* 01 // Full-Bleed Architectural Hero Banner */}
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
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col items-center justify-center text-center">
            <h1 className="font-display font-semibold tracking-[-0.04em] text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-white select-none">
              Ruled Lines
            </h1>
            <p className="mt-3 font-body text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80">
              Architecture &amp; Design — Lilongwe, Malawi
            </p>
          </div>
        </section>

        {/* 02 // Who We Are & Our Story */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-white">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00]">
                  Who We Are
                </span>
              </div>

              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.16] text-[#0A0A0A] max-w-2xl">
                  We don&apos;t design fronts. We design wholes — interior,
                  exterior, landscape, boundary and every detail in between.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#52504B] leading-relaxed max-w-2xl">
                  A full-service design studio built on one belief: every line
                  drawn should mean something. We call it{" "}
                  <strong className="text-[#0A0A0A] font-semibold">
                    360 design
                  </strong>
                  , and it is the only way we know how to work.
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center rounded-full bg-[#0A0A0A] px-6 py-2.5 font-body text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
                  >
                    Let Us Design the Whole Thing
                  </Link>
                </div>

                {/* Hairline Divider + Square Photo & Our Story / Philosophy */}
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
                        Our Story
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                        Born out of frustration with design that stops at the
                        front door—stunning facades hiding unresolved interiors
                        and abandoned sides—we built a practice where the fence
                        gets as much thought as the façade, and the garden talks
                        to the building.
                      </p>
                    </div>

                    <div>
                      <Layers className="h-5 w-5 text-[#FF4D00] mb-3" />
                      <h3 className="font-display text-base font-semibold text-[#0A0A0A]">
                        Our Drafting Standard
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#52504B] leading-relaxed">
                        A ruled line knows exactly where it begins and exactly
                        where it ends. That precision—that refusal to leave
                        anything unresolved—became our philosophy, our name, and
                        our standard.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 // 360 Design — Orange Borderless Architectural Staircase Grid */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-[#FF4D00] text-[#0A0A0A]">
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-2xl mb-14">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-[#0A0A0A]" />
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-white">
                  360 Design · Four Parts. One Design.
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                Designed to be seen from every angle.{" "}
                <span className="text-white">
                  Built to be remembered from all of them.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
              {[
                {
                  num: "01",
                  title: "Exterior",
                  desc: "All elevations, not just the street face—complete exterior envelopes resolved in every light and at every hour.",
                  image: "/images/projects/area-43-5-bedroom-renders/07.webp",
                  alt: "Complete exterior architectural envelope",
                  stepClass: "lg:mt-0",
                },
                {
                  num: "02",
                  title: "Interior",
                  desc: "Space planning and interior detail integrated from day one so inside and outside speak the exact same language.",
                  image: "/images/projects/mr-nyasulu-interior-offices/06.webp",
                  alt: "Integrated interior architecture and joinery",
                  stepClass: "lg:mt-14",
                },
                {
                  num: "03",
                  title: "Landscape",
                  desc: "Gardens, hardscape, and outdoor transitions designed from the very first sketch—never left as an afterthought.",
                  image: "/images/projects/balaka-landscape-design/04.webp",
                  alt: "Landscape and outdoor transitions",
                  stepClass: "lg:mt-28",
                },
                {
                  num: "04",
                  title: "Boundary",
                  desc: "Boundary walls, gates, and driveways resolved alongside the building so the whole site reads as one coherent work.",
                  image:
                    "/images/projects/area-43-4-bedroom-house-without-swimming-pool/04.webp",
                  alt: "Boundary walls, gates, and driveway architecture",
                  stepClass: "lg:mt-42",
                },
              ].map((pillar) => (
                <article
                  key={pillar.num}
                  className={`flex flex-col ${pillar.stepClass}`}
                >
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0A0A0A] mb-5 shadow-[0_14px_34px_rgba(0,0,0,0.18)]">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      quality={90}
                      className="object-cover"
                    />
                  </div>
                  <span className="font-mono-tech text-xs font-semibold text-white">
                    {pillar.num}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0A0A0A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/90 leading-relaxed">
                    {pillar.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 // Full-Bleed Architectural Statement Band */}
        <section className="relative h-[56vh] min-h-[400px] max-h-[580px] w-full overflow-hidden bg-[#0A0A0A]">
          <Image
            src="/images/projects/bridget-area-43-4-bedroom-house-images/03.webp"
            alt="Ruled Lines Studio architectural residence"
            fill
            sizes="100vw"
            quality={90}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 pb-12 flex items-end">
            <div className="max-w-2xl">
              <p className="font-display text-xl sm:text-3xl font-medium text-white leading-snug">
                One studio: not three consultants working apart. One drawing
                set: built exactly as designed. One intent: every angle, every
                hour of light.
              </p>
            </div>
          </div>
        </section>

        {/* 05 // Centered Trio + Who We Work With Statement */}
        <section className="py-20 md:py-24 px-5 md:px-10 bg-white border-b border-black/8">
          <div className="mx-auto max-w-[1400px] flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="relative h-36 w-28 sm:h-48 sm:w-36 rounded-2xl overflow-hidden bg-[#F6F5F1] -rotate-3 shadow-md">
                <Image
                  src="/images/projects/commercial-building-in-area-43/04.webp"
                  alt="Proposed Commercial Building, Area 43"
                  fill
                  sizes="(max-width: 640px) 220px, 320px"
                  quality={90}
                  className="object-cover"
                />
              </div>
              <div className="relative h-44 w-32 sm:h-56 sm:w-44 rounded-2xl overflow-hidden bg-[#F6F5F1] z-10 shadow-xl border-2 border-white">
                <Image
                  src="/images/projects/p-and-l-kusani-chitedze-4-bedroom-house/04.webp"
                  alt="4-Bedroom Family Home, Chitedze"
                  fill
                  sizes="(max-width: 640px) 260px, 380px"
                  quality={90}
                  className="object-cover"
                />
              </div>
              <div className="relative h-36 w-28 sm:h-48 sm:w-36 rounded-2xl overflow-hidden bg-[#F6F5F1] rotate-3 shadow-md">
                <Image
                  src="/images/projects/mr-nyasulu-interior-offices/05.webp"
                  alt="Executive Office Interior Design, Lilongwe"
                  fill
                  sizes="(max-width: 640px) 220px, 320px"
                  quality={90}
                  className="object-cover"
                />
              </div>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0A0A0A] max-w-xl">
              Clients who are done with ordinary
            </h2>
            <p className="mt-3 text-sm text-[#52504B] max-w-lg leading-relaxed">
              From homeowners and developers to institutions and organisations
              across Malawi—we work with clients who want people to walk around
              their space, not just past it.
            </p>
            <Link
              href="/projects"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0A0A0A] px-6 py-2.5 font-body text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
            >
              Explore Our Work
            </Link>
          </div>
        </section>

        {/* 06 // Our Team — "A small studio. Four people." */}
        <section className="py-20 md:py-28 px-5 md:px-10 bg-white">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Tile 1: Intro Card */}
              <div className="rounded-[20px] border border-black/10 bg-white p-7 flex flex-col justify-between min-h-[340px]">
                <div>
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00]">
                    A Small Studio · Four People
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                    Our
                    <span className="block">Team</span>
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#52504B] leading-relaxed">
                  One tight-knit studio in Area 47, Sector 4, Lilongwe—resolving
                  architecture, interiors, landscape, and boundary under one
                  roof.
                </p>
              </div>

              {/* Tiles 2–5: The Four Studio Members */}
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="group relative rounded-[20px] overflow-hidden bg-[#0A0A0A] min-h-[340px]"
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <div className="font-display text-lg font-semibold">
                      {member.name}
                    </div>
                    <div className="font-body text-xs text-white/80 mt-0.5">
                      {member.role}
                    </div>
                  </div>
                </div>
              ))}

              {/* Tile 6: Join the Team Accent Card */}
              <div className="rounded-[20px] bg-[#0A0A0A] text-white p-7 flex flex-col justify-between min-h-[340px]">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                    Work With
                    <span className="block text-[#FF4D00]">Ruled Lines</span>
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/70 leading-relaxed">
                    Precision in every direction. Reach out to collaborate or
                    join our Lilongwe studio.
                  </p>
                </div>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center w-full rounded-full bg-white py-2.5 font-body text-xs font-semibold text-[#0A0A0A] hover:bg-[#FF4D00] hover:text-white transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* 07 // FAQ Section */}
        <AboutFaq />
      </main>

      <Footer />
    </div>
  );
}
