import { NextResponse } from "next/server";
import { sanitizeText } from "@/lib/validation";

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

  const code = sanitizeText(body.code, 6);
  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json(
      { ok: false, message: "Enter a valid 6-digit verification code." },
      { status: 422 }
    );
  }

  // Wire against `verification_codes` table once PostgreSQL/MySQL is connected.
  return NextResponse.json({
    ok: true,
    verified: true,
    mode: "dev-preview",
    message: "2FA endpoint ready. Connect DB to validate persisted codes.",
  });
}
