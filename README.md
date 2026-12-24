# Ruled Lines Studio

Architecture & 360 Design Studio website — **Area 47, Sector 4, Lilongwe, Malawi**.
Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Three.js** (real GLB architectural model showcase).

---

## Local Development

```bash
npm install
cp .env.example .env.local   # already created for local dev
npm run dev
```

Visit `http://localhost:3000`. The site and backend API routes run immediately out of the box with **zero database or SMTP setup required** (in-memory store + dry-run email logging).

---

## Environment Variables

See [`.env.example`](.env.example) for the complete template.

| Variable | Purpose | Local Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL | `http://localhost:3000` |
| `DB_CLIENT` | `memory`, `postgres`, or `mysql` | `memory` |
| `DATABASE_URL` | PostgreSQL or MySQL connection string | unset |
| `AUTH_SECRET` | Random 64-char hex secret for signing session cookies | dev placeholder |
| `SESSION_TTL_HOURS` | Session cookie lifetime | `24` |
| `CMS_ADMIN_EMAIL` | Admin login email | `ruledlinesstudio@gmail.com` |
| `CMS_ADMIN_PASSWORD_HASH` | `salt:scryptHash` generated via `hashPassword()` in `lib/auth.ts` | unset |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | SMTP credentials | unset (dry-run mode) |
| `SMTP_FROM` | Sender address | `"Ruled Lines Studio <ruledlinesstudio@gmail.com>"` |
| `CONTACT_NOTIFY_TO` | Recipient for contact form inquiries | `ruledlinesstudio@gmail.com` |

---

## Database Schemas & Migrations

Ready-to-run SQL migrations are included for both **PostgreSQL 14+** and **MySQL 8+**:

### PostgreSQL
```bash
psql "$DATABASE_URL" -f db/migrations/postgres/001_init.sql
psql "$DATABASE_URL" -f db/seeds/postgres.sql
```

### MySQL 8+
```bash
mysql -u USER -p DATABASE_NAME < db/migrations/mysql/001_init.sql
mysql -u USER -p DATABASE_NAME < db/seeds/mysql.sql
```

### Regenerate Seed SQL Files
```bash
npm run seed
```

Tables created:
- `users`, `sessions`, `verification_codes`
- `contact_inquiries`
- `projects`, `project_gallery_images`
- `team_members`, `services`
- `cms_sections`, `studio_settings` (pre-seeded with studio contact details, socials, and map coordinates)

When connecting a live database:
1. Install the driver: `npm i pg` (PostgreSQL) or `npm i mysql2` (MySQL).
2. Set `DB_CLIENT` and `DATABASE_URL` in `.env.local` (or your host environment).
3. Wire the query runner inside `lib/db.ts` using parameterized queries.

---

## SMTP Mailing Setup

The mailer adapter in `lib/mailer.ts` runs in **dry-run mode** while `SMTP_HOST` is unset (logging sanitized previews to the server console).

To enable live emails:
1. Install Nodemailer: `npm i nodemailer`
2. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `CONTACT_NOTIFY_TO`.
3. Send the message inside `sendMail()` in `lib/mailer.ts`.

---

## Backend API Routes

| Endpoint | Methods | Purpose |
| --- | --- | --- |
| `/api/health` | `GET` | Service status, active DB mode, and mailer mode |
| `/api/contact` | `GET`, `POST` | List/submit contact inquiries (wired to Contact Us form) |
| `/api/projects` | `GET`, `POST` | List (optional `?category=`) or create projects |
| `/api/projects/[slug]` | `GET`, `PATCH`, `DELETE` | Fetch, update, or remove a project by slug |
| `/api/cms` | `GET`, `PATCH` | Read or update CMS sections and studio settings |
| `/api/auth/login` | `POST` | Sign in and set `HttpOnly`, `SameSite=Lax` session cookie |
| `/api/auth/logout` | `POST` | Clear session cookie |
| `/api/auth/session` | `GET` | Check active session |
| `/api/auth/verify-2fa` | `POST` | Validate 6-digit verification code |
| `/api/auth/forgot-password` | `POST` | Queue password reset verification code |

---

## Security Notes (OWASP)

- All inputs are trimmed, control-character stripped, length-capped, and validated in `lib/validation.ts`.
- Passwords use `node:crypto` `scryptSync` + `timingSafeEqual`; sessions use HMAC-SHA256 signed `HttpOnly` cookies.
- Forgot-password returns a generic confirmation message to prevent account enumeration.
- Never commit `.env.local` or production secrets to Git.
