import { NextResponse } from "next/server";
import { deleteProject, findProject, upsertProject } from "@/lib/store";
import { isValidSlug } from "@/lib/validation";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ ok: false, message: "Invalid slug." }, { status: 400 });
  }
  const project = findProject(slug);
  if (!project) {
    return NextResponse.json({ ok: false, message: "Project not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, project });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ ok: false, message: "Invalid slug." }, { status: 400 });
  }
  const existing = findProject(slug);
  if (!existing) {
    return NextResponse.json({ ok: false, message: "Project not found." }, { status: 404 });
  }
  let patch: Record<string, unknown>;
  try {
    patch = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON payload." }, { status: 400 });
  }

  const updated = upsertProject({
    ...existing,
    ...patch,
    slug: existing.slug,
  });
  return NextResponse.json({ ok: true, project: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ ok: false, message: "Invalid slug." }, { status: 400 });
  }
  const deleted = deleteProject(slug);
  if (!deleted) {
    return NextResponse.json({ ok: false, message: "Project not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, deleted: slug });
}
