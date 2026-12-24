import { NextResponse } from "next/server";
import { getMailerStatus, sendMail } from "@/lib/mailer";
import { addInquiry, listInquiries } from "@/lib/store";
import { validateContactInput } from "@/lib/validation";

export async function GET() {
  const inquiries = listInquiries();
  return NextResponse.json({
    ok: true,
    count: inquiries.length,
    inquiries,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = validateContactInput(body);
  if (!parsed.ok || !parsed.data) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        errors: parsed.errors,
      },
      { status: 422 }
    );
  }

  const { name, company, email, phone, budget, message } = parsed.data;
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ipAddress = forwardedFor ? forwardedFor.split(",")[0].trim() : null;

  const mailerStatus = getMailerStatus();
  const mailResult = await sendMail({
    to: mailerStatus.notifyTo,
    replyTo: email,
    subject: `New Commission Inquiry — ${name} (${budget})`,
    text: [
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Budget: ${budget}`,
      "",
      "Project Brief:",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  });

  const inquiry = addInquiry({
    name,
    company,
    email,
    phone,
    budget,
    message,
    emailSent: mailResult.delivered,
    ipAddress,
  });

  return NextResponse.json(
    {
      ok: true,
      id: inquiry.id,
      message: `Thank you, ${name}. Your inquiry has been received by Ruled Lines Studio.`,
      mailMode: mailResult.mode,
    },
    { status: 201 }
  );
}
