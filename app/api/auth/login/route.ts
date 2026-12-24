import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  generateSixDigitCode,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { sendMail } from "@/lib/mailer";
import { isValidEmail, sanitizeText } from "@/lib/validation";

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

  const email = sanitizeText(body.email, 255).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (!isValidEmail(email) || password.length < 6) {
    return NextResponse.json(
      { ok: false, message: "Enter a valid email and password." },
      { status: 422 }
    );
  }

  const adminEmail = (
    process.env.CMS_ADMIN_EMAIL || "ruledlinesstudio@gmail.com"
  ).toLowerCase();
  const adminHash = process.env.CMS_ADMIN_PASSWORD_HASH?.trim();

  // When a live password hash is configured, enforce strict verification.
  if (adminHash) {
    if (email !== adminEmail || !verifyPassword(password, adminHash)) {
      return NextResponse.json(
        { ok: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }
  }

  // Scaffolded 2FA code email via mailer adapter (dry-run when SMTP is unset)
  const twoFaCode = generateSixDigitCode();
  await sendMail({
    to: email,
    subject: "Ruled Lines Studio CMS — 2FA Verification Code",
    text: `Your 6-digit verification code is: ${twoFaCode}`,
  });

  const token = signSessionToken({
    sub: "cms-admin",
    email,
    role: "admin",
  });

  const response = NextResponse.json({
    ok: true,
    user: { email, role: "admin" },
    requiresTwoFactor: false,
    authMode: adminHash ? "configured" : "dev-preview",
  });

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Number(process.env.SESSION_TTL_HOURS || "24") * 3600,
  });

  return response;
}
