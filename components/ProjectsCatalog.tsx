"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA, type ProjectDetail } from "@/data/projects";

type Category = "All" | ProjectDetail["category"];
const CATEGORIES: Category[] = ["All", "Residential", "Pavilion", "Interior"];

export default function ProjectsCatalog() {
  const [filter, setFilter] = useState<Category>("All");

  const visibleProjects =
    filter === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filter);

  const [leadProject, ...restProjects] = visibleProjects;

  return (
    <section className="py-14 md:py-20 px-5 md:px-10 bg-white">
      <div className="mx-auto max-w-[1400px]">
        {/* Header + Filter Pills */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-[2px] w-6 bg-[#FF4D00]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#66645E]">
                Archive · 2024–2026
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-[#0A0A0A]">
              Selected Projects
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-5 py-2 font-body text-xs font-medium border transition-all ${
                    active
                      ? "bg-[#0A0A0A] border-[#0A0A0A] text-white"
                      : "bg-white border-black/15 text-[#0A0A0A]/75 hover:border-[#FF4D00] hover:text-[#FF4D00]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lead Project — Cardless Editorial Spread */}
        {leadProject && (
          <Link
            href={`/projects/${leadProject.slug}`}
            className="mt-12 pb-12 border-b border-black/10 group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[460px] rounded-[20px] overflow-hidden bg-[#0A0A0A]">
              <Image
                src={leadProject.heroImage}
                alt={leadProject.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                    {leadProject.category}
                  </span>
                  <span className="font-body text-xs font-medium text-[#66645E]">
                    {leadProject.location} · {leadProject.year}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0A0A0A] group-hover:text-[#FF4D00] transition-colors">
                  {leadProject.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#52504B] leading-relaxed">
                  {leadProject.summary}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#66645E]">Area</div>
                  <div className="font-display text-lg font-semibold text-[#0A0A0A]">
                    {leadProject.area}
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-medium text-white group-hover:bg-[#FF4D00] transition-colors">
                  View Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Asymmetric 7/5 Cardless Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
          {restProjects.map((project, idx) => {
            const isWide = idx % 3 === 0;
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`group flex flex-col justify-between ${
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <div className="relative h-72 sm:h-88 w-full rounded-[20px] overflow-hidden bg-[#0A0A0A]">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="pt-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between font-body text-xs font-medium text-[#66645E]">
                      <span className="text-[#FF4D00] font-semibold">
                        {project.category}
                      </span>
                      <span>
                        {project.location} · {project.area}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A0A0A] group-hover:text-[#FF4D00] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#52504B] leading-relaxed">
                      {project.materials}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-black/10 flex items-center justify-between">
                    <span className="font-body text-xs font-semibold text-[#0A0A0A]">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-[#FF4D00]">
                      Explore Project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
