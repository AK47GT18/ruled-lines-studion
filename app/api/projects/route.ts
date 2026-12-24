import { NextResponse } from "next/server";
import type { ProjectDetail } from "@/data/projects";
import { listProjects, upsertProject } from "@/lib/store";
import { isValidSlug, sanitizeText } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  let items = listProjects();

  if (
    category === "Residential" ||
    category === "Pavilion" ||
    category === "Interior"
  ) {
    items = items.filter((p) => p.category === category);
  }

  return NextResponse.json({
    ok: true,
    count: items.length,
    projects: items,
  });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const slug = sanitizeText(body.slug, 180).toLowerCase();
  const title = sanitizeText(body.title, 220);
  const category = body.category;

  if (!isValidSlug(slug)) {
    return NextResponse.json(
      { ok: false, message: "Valid URL slug is required." },
      { status: 422 }
    );
  }
  if (!title) {
    return NextResponse.json(
      { ok: false, message: "Project title is required." },
      { status: 422 }
    );
  }
  if (
    category !== "Residential" &&
    category !== "Pavilion" &&
    category !== "Interior"
  ) {
    return NextResponse.json(
      { ok: false, message: "Invalid project category." },
      { status: 422 }
    );
  }

  const project: ProjectDetail = {
    slug,
    code: sanitizeText(body.code, 40),
    title,
    category,
    location: sanitizeText(body.location, 180) || "Lilongwe · Malawi",
    year: sanitizeText(body.year, 16) || String(new Date().getFullYear()),
    area: sanitizeText(body.area, 64) || "TBD",
    budget: sanitizeText(body.budget, 80),
    status: sanitizeText(body.status, 100) || "Design",
    summary: sanitizeText(body.summary, 1000),
    architecturalStory: Array.isArray(body.architecturalStory)
      ? body.architecturalStory.map((s) => sanitizeText(s, 1500)).filter(Boolean)
      : [],
    materials: sanitizeText(body.materials, 300),
    heroImage:
      sanitizeText(body.heroImage, 300) ||
      "/images/projects/area-43-5-bedroom-renders/01.webp",
    gallery: Array.isArray(body.gallery) ? (body.gallery as ProjectDetail["gallery"]) : [],
    specs: Array.isArray(body.specs) ? (body.specs as ProjectDetail["specs"]) : [],
  };

  const saved = upsertProject(project);
  return NextResponse.json({ ok: true, project: saved }, { status: 201 });
}
