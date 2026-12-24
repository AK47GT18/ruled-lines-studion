export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  budget: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  return email.length <= 255 && EMAIL_RE.test(email);
}

export function isValidSlug(slug: string): boolean {
  return slug.length > 0 && slug.length <= 180 && SAFE_SLUG_RE.test(slug);
}

export function validateContactInput(input: unknown): {
  ok: boolean;
  data?: ContactPayload;
  errors?: Record<string, string>;
} {
  const body = (input && typeof input === "object" ? input : {}) as Record<
    string,
    unknown
  >;

  const name = sanitizeText(body.name, 160);
  const company = sanitizeText(body.company, 160);
  const email = sanitizeText(body.email, 255).toLowerCase();
  const phone = sanitizeText(body.phone, 64);
  const budget = sanitizeText(body.budget, 120);
  const message = sanitizeText(body.message, 4000);

  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (budget.length < 2) {
    errors.budget = "Please enter your estimated project budget.";
  }
  if (message.length < 10) {
    errors.message =
      "Please describe your project (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { name, company, email, phone, budget, message },
  };
}
