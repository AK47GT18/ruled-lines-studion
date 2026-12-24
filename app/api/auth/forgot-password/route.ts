import { NextResponse } from "next/server";
import { generateSixDigitCode } from "@/lib/auth";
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
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const resetCode = generateSixDigitCode();
  const mailResult = await sendMail({
    to: email,
    subject: "Ruled Lines Studio CMS — Password Reset Code",
    text: `Use this 6-digit code to reset your CMS password: ${resetCode}`,
  });

  // Always return generic confirmation to prevent account enumeration (OWASP)
  return NextResponse.json({
    ok: true,
    mailMode: mailResult.mode,
    message:
      "If an account exists for that email, a reset code has been queued.",
  });
}
