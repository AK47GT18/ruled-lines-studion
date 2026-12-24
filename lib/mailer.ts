export interface MailMessage {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

export interface MailResult {
  delivered: boolean;
  mode: "smtp" | "dry-run";
  note: string;
}

export function getMailerStatus() {
  const configured = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
  return {
    mode: configured ? ("smtp" as const) : ("dry-run" as const),
    configured,
    from:
      process.env.SMTP_FROM || "Ruled Lines Studio <ruledlinesstudio@gmail.com>",
    notifyTo: process.env.CONTACT_NOTIFY_TO || "ruledlinesstudio@gmail.com",
  };
}

/**
 * Sends email via SMTP when configured; otherwise logs a sanitized dry-run
 * preview in server logs so the contact & auth flows work cleanly without SMTP.
 * Wire `nodemailer` here once SMTP credentials are provided.
 */
export async function sendMail(message: MailMessage): Promise<MailResult> {
  const status = getMailerStatus();

  if (!status.configured) {
    console.info("[mailer:dry-run]", {
      from: status.from,
      to: message.to,
      subject: message.subject,
      replyTo: message.replyTo ?? null,
    });
    return {
      delivered: false,
      mode: "dry-run",
      note: "SMTP not configured; email queued in dry-run mode.",
    };
  }

  // Production hook: install `nodemailer` and send using process.env.SMTP_*
  console.info("[mailer:smtp-ready]", {
    host: process.env.SMTP_HOST,
    to: message.to,
    subject: message.subject,
  });

  return {
    delivered: false,
    mode: "smtp",
    note: "SMTP credentials detected; install nodemailer in lib/mailer.ts to transmit.",
  };
}
