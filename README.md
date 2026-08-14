# Deshmukh Technologies

Marketing website for **Deshmukh Technologies LLP**, a founder-led software studio in Degloor, Nanded, Maharashtra, India.

Built with Next.js App Router, TypeScript, and Tailwind CSS. The visual identity is original. Company contact details on the site are the studio’s real details; project pages are labelled as representative solutions, not named-client case studies.

## Stack

- Next.js App Router
- TypeScript (strict)
- Tailwind CSS
- Zod validation
- PostgreSQL / Supabase-ready lead store
- Resend email notifications
- Vitest + Playwright

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run check
```

`npm run check` is the local quality gate (lint, types, unit tests, format, production build). Install Playwright browsers once with `npx playwright install chromium` before `test:e2e`.

Cloud Agent environments install with `npm ci` and start the Next.js dev server from `.cursor/environment.json`.

## Environment

See `.env.example`. Server-only values must not use the `NEXT_PUBLIC_` prefix.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (development / staging / production) |
| `DATABASE_URL` | PostgreSQL connection for leads (required in production) |
| `DATABASE_SSL` | `verify` (default remote), `noverify`, or `disable` |
| `EMAIL_API_KEY` | Resend API key |
| `CONTACT_NOTIFICATION_EMAIL` | Inbox for new enquiries |
| `EMAIL_FROM` | Optional verified From address |
| `ALLOW_IN_MEMORY_LEADS` | Preview-only fallback when no database is configured |

Apply `scripts/schema.sql` in PostgreSQL/Supabase, or let the contact API create the `leads` table on first insert.

## Production notes

- Configure `DATABASE_URL` and email secrets in the host (Vercel, etc.). Without a database, production enquiries return HTTP 503 and ask the visitor to email or call.
- Canonical domain is controlled only by `NEXT_PUBLIC_SITE_URL`.
- GitHub Actions runs lint, types, tests, Playwright, `npm audit`, and a production build on every pull request.
- Dependabot and CodeQL workflows are included. Enable GitHub secret scanning, Dependency graph, and branch protection in the repository settings. Dependency review is non-blocking until Dependency graph is turned on.
