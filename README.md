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
Opens WhatsApp with the details filled in, and posts to `/api/appointment`, which
saves it to the clinic database (shows up live in the admin panel) and, optionally, emails it.

## Admin panel (`/admin`) and patient portal (`/patient-login`)
Ported from the Usha Dental admin panel, on a **multi-tenant** database: one Supabase
project serves many clinics, and Row Level Security keeps each clinic's data separate.

- Admin: analytics, calendar, patients (consultations with doctor, prescriptions,
  bills with installments, reports, PDF letterhead), old patients, appointments,
  Rx templates, doctors, testimonials, blog, gallery, FAQ, popup, notes, WhatsApp, devices,
  clinic settings.
- Patient portal: login with Patient ID (e.g. `SRK-P-000001`) + last 4 digits of mobile;
  medicines, bills (UPI payment), reports, appointment requests.
- Code: `src/admin/` (pages, libs, portal). Clinic-type lists (dental / hospital) are in
  `src/admin/lib/presets.js`.

### Setup (once)
1. Create a Supabase project. In **SQL Editor** run
   `supabase/migrations/20261217000000_multitenant_core.sql`.
2. **Authentication → Users → Add user**: the hospital admin's email + password.
3. In SQL Editor:
   ```sql
   select create_tenant('srk-city', 'SRK City Hospital & Research Center', 'SRK', 'hospital', 'admin@example.com');
   ```
4. Vercel → Settings → Environment Variables:

| Variable | Example |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key |
| `NEXT_PUBLIC_TENANT_SLUG` | `srk-city` |

5. Open `/admin`, log in, fill **Clinic Settings** (logo, phones, Hindi name, UPI ID) and add **Doctors**.

### Adding another clinic
Add its admin user (step 2), then `select create_tenant('<slug>', '<name>', '<PREFIX>', 'dental' | 'hospital', '<admin email>');`.
More logins for a clinic: `select add_tenant_member('<slug>', '<email>', 'admin' | 'staff');`.
A login that belongs to several clinics gets a clinic switcher in the sidebar.

### Database tests
`supabase/tests/rls_test.sql` checks the isolation between clinics on a local Postgres:
```
psql -v ON_ERROR_STOP=1 -f supabase/tests/supabase_stubs.sql \
     -f supabase/migrations/20261217000000_multitenant_core.sql -f supabase/tests/rls_test.sql
```

### Email for appointments (optional)
| Variable | Example |
|---|---|
| `RESEND_API_KEY` | from resend.com |
| `APPOINTMENT_EMAIL` | hospital inbox |
| `APPOINTMENT_FROM` | `SRK City Hospital <noreply@your-domain>` (verified in Resend) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.in` (for SEO links) |
