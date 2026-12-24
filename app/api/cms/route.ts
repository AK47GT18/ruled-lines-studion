import { NextResponse } from "next/server";
import {
  getCmsSnapshot,
  updateCmsSection,
  updateStudioSettings,
  type StudioSettings,
} from "@/lib/store";
import { sanitizeText } from "@/lib/validation";

export async function GET() {
  return NextResponse.json({ ok: true, ...getCmsSnapshot() });
}

export async function PATCH(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (body.settings && typeof body.settings === "object") {
    const updatedSettings = updateStudioSettings(
      body.settings as Partial<StudioSettings>
    );
    return NextResponse.json({ ok: true, settings: updatedSettings });
  }

  const sectionId = sanitizeText(body.sectionId, 120);
  if (!sectionId) {
    return NextResponse.json(
      { ok: false, message: "Provide either sectionId or settings." },
      { status: 422 }
    );
  }

  const updated = updateCmsSection(sectionId, {
    status:
      body.status === "Published" || body.status === "Draft"
        ? body.status
        : undefined,
    previewText:
      typeof body.previewText === "string"
        ? sanitizeText(body.previewText, 400)
        : undefined,
    fields: Array.isArray(body.fields)
      ? (body.fields as Parameters<typeof updateCmsSection>[1]["fields"])
      : undefined,
  });

  if (!updated) {
    return NextResponse.json(
      { ok: false, message: "CMS section not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, section: updated });
}
