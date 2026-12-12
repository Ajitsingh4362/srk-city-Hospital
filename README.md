# SRK City Hospital & Research Center — website

Next.js 16 (App Router) + Tailwind CSS 4, bilingual (Hindi default at `/hi`, English at `/en`). Deployed on Vercel.

## Run locally
```
npm install
npm run dev        # http://localhost:3000
```

## Edit content
All hospital text, services, doctors, phone numbers and gallery live in `src/content/site.ts`
(interface text in `src/content/ui.ts`). Pages only read from these files.

- Hide dental section / Dr. Preeti Rajguru: set `features.dental = false`.
- Images: `public/images/` (webp).

## Appointment form
Opens WhatsApp with the details filled in, and posts to `/api/appointment`.
To also receive an email, set in Vercel → Settings → Environment Variables:

| Variable | Example |
|---|---|
| `RESEND_API_KEY` | from resend.com |
| `APPOINTMENT_EMAIL` | hospital inbox |
| `APPOINTMENT_FROM` | `SRK City Hospital <noreply@your-domain>` (verified in Resend) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.in` (for SEO links) |

## Phase 2 (admin panel)
Replace the exports of `src/content/site.ts` with database queries (Postgres + Prisma),
save `/api/appointment` requests to the database, and add `/admin` routes with Auth.js.
