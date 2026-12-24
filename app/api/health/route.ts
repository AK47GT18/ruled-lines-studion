import { NextResponse } from "next/server";
import { getDbStatus } from "@/lib/db";
import { getMailerStatus } from "@/lib/mailer";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "ruled-lines-studio-api",
    timestamp: new Date().toISOString(),
    database: getDbStatus(),
    mailer: getMailerStatus(),
  });
}
