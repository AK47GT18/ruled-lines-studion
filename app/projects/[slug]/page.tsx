import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ProjectGallery";
import InteractiveFloorPlan from "@/components/InteractiveFloorPlan";
import { getProjectBySlug, PROJECTS_DATA } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found — Ruled Lines Studio" };
  }
  return {
    title: `${project.title} — Ruled Lines Studio`,
    description: project.summary,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  const nextProject =
    PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length];

  return (
    <main>
      {/* 01 // True Full-Bleed Project Hero Photograph (Higher & Prominent) */}
      <section className="relative h-[86vh] min-h-[560px] max-h-[880px] w-full overflow-hidden bg-[#0A0A0A]">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75" />

        {/* Bottom Hero Title + Back/Next Navigation */}
        <div className="absolute inset-x-0 bottom-10 md:bottom-14 z-10 px-5 md:px-10">
          <div className="mx-auto max-w-[1400px]">
            <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-2">
              {project.category} · {project.location}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-white max-w-3xl">
                {project.title}
              </h1>

              <div className="flex items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-2 font-body text-xs font-medium text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Projects
                </Link>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-4 py-2 font-body text-xs font-medium text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
                >
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 // Complete Project Gallery Right Below the Hero */}
      <ProjectGallery images={project.gallery} title={project.title} />

      {/* 03 // Description + Technical Specifications Table */}
      <section className="py-16 md:py-24 px-5 md:px-10 bg-white border-t border-black/8">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#FF4D00] mb-2">
              Architectural Overview
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0A0A0A]">
              {project.title}
            </h2>
            <p className="mt-4 text-lg text-[#0A0A0A] leading-relaxed font-medium">
              {project.summary}
            </p>

            <div className="mt-6 space-y-4 text-base text-[#52504B] leading-relaxed">
              {project.architecturalStory.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-body text-xs font-medium uppercase tracking-[0.14em] text-[#66645E]">
                  Primary Materiality
                </div>
                <div className="mt-1 font-display text-base font-medium text-[#0A0A0A]">
                  {project.materials}
                </div>
              </div>

              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#FF4D00] transition-colors"
              >
                Commission Similar Project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-[#0A0A0A] mb-5">
              Project specifications
            </h3>
            <div className="divide-y divide-black/10 border-t border-black/10">
              {project.specs.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`flex items-center justify-between py-3.5 ${
                    idx === project.specs.length - 1
                      ? "bg-[#0A0A0A] text-white px-4 rounded-xl mt-3 border-none"
                      : ""
                  }`}
                >
                  <span
                    className={`font-body text-xs font-medium tracking-[0.06em] ${
                      idx === project.specs.length - 1
                        ? "text-[#FF4D00]"
                        : "text-[#66645E]"
                    }`}
                  >
                    {spec.label}
                  </span>
                  <span className="font-display text-sm font-semibold">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 // Electronic Floor Plan */}
      <InteractiveFloorPlan />
    </main>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar />
      <Suspense
        fallback={
          <main className="min-h-[80vh] bg-white px-5 md:px-10 pt-28 pb-16">
            <div className="mx-auto max-w-[1400px] h-[60vh] rounded-[24px] bg-[#F6F5F1] animate-pulse" />
          </main>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
