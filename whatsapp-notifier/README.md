# WhatsApp notifier (Baileys)

Sends the clinic's WhatsApp messages automatically from the clinic's own
WhatsApp number, without opening WhatsApp: appointment confirmations,
prescriptions, bills, welcome messages, the website booking confirmation,
and the scheduled ones (appointment reminder the day before, follow-up
reminder, birthday wish, post-visit feedback, 7-day follow-up).

It also sends the "new appointment" notifications to the phones and computers
where an admin turned them on (admin panel -> Alerts, `push.js`). No extra
settings: the signing keys are made on the first start and kept in Supabase.

From 9 PM it sends one "Today" summary (appointments, new patients, received,
due) to the devices of owners and admins who turned it on; staff never get it.

From 2 AM it saves a backup of the hospital's records (`backup.js`) in the
private `patient-documents` storage, folder `<clinic id>/backups/`: the last 30
nights plus the first one of each of the last 12 months. Each one is read back
and checked. Admin panel -> Backup shows the result, makes one now and downloads
them. The backups sit in the same Supabase project as the data and leave out
uploaded files (X-rays, reports), so download one to a computer every month.
To put deleted records back: `scripts/backup/restore-sql.mjs`.

This is dr-suresh's notifier (`dr-suresh/whatsapp-notifier`), copied as it
is. The only changes:

- **One clinic per service.** The database holds several clinics, so every
  query is limited to `TENANT_ID` (see `tenantClient.js`). Each clinic that
  wants automatic WhatsApp runs its own copy of this service, linked to its
  own number.
- **No built-in database.** `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and
  `TENANT_ID` must be set, or the service stops at start.
- **Message text** uses the clinic's name (`CLINIC_NAME_HI`) and website
  (`CLINIC_WEBSITE`). The doctor's name and the Google review link are
  optional (`DOCTOR_NAME_HI`, `GOOGLE_REVIEW_LINK`), since a hospital has
  several doctors.

The database tables are in
`supabase/migrations/20261218000000_whatsapp_notifier.sql`.

## Deploy on Render (free)

1. Supabase → SQL Editor: run
   `supabase/migrations/20261218000000_whatsapp_notifier.sql`.
2. Render → **New → Web Service** → this GitHub repo.
   - Root Directory: `whatsapp-notifier`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance type: Free
3. Render → Environment:

   | Key | Value |
   |---|---|
   | `SUPABASE_URL` | `https://<project>.supabase.co` |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API Keys → **secret** key (`sb_secret_...`). Never put this key in the website or the repo. |
   | `TENANT_ID` | the clinic's id: `select id from tenants where slug = 'srk-city';` |
   | `ADMIN_EMAILS` | admin login emails allowed to use WhatsApp, comma separated |
   | `CLINIC_NAME_HI` | e.g. `एसआरके सिटी हॉस्पिटल` |
   | `CLINIC_WEBSITE` | e.g. `Srkcityhospital.com` |
   | `CRON_SECRET` | any long random text (for the Supabase scheduler below) |
   | `DOCTOR_NAME_HI` | optional, only for a single-doctor clinic |
   | `GOOGLE_REVIEW_LINK` | optional |

4. When Render shows the service as live, copy its address
   (`https://<name>.onrender.com`) into the admin panel → **Clinic Settings →
   WhatsApp notifier URL**, and save.
5. Admin panel → **WhatsApp**: a QR code appears. On the clinic's phone:
   WhatsApp → Settings → Linked devices → Link a device → scan it.

From then on the admin panel sends through this service. The session is
saved in Supabase (`whatsapp_auth`), so restarts don't need a new scan.

## Keep it awake (Render free tier)

Render's free tier sleeps after 15 minutes without traffic, which would miss
the scheduled reminders. The service pings itself every 5 minutes; as a
backup, let Supabase call it: run `supabase/whatsapp_scheduler.sql` after
replacing the service address and `CRON_SECRET` in it.

## Bulk messages

Festival wishes and the 1st/15th promo send the same text to every patient,
which is the pattern WhatsApp bans numbers for. They stay off unless
`ENABLE_BULK_BROADCASTS=true` is set. Festival dates are in the `festivals`
table and the promo text in `monthly_promo` (both per clinic).

## SMS (optional)

Appointment confirmations and reminders can also go out as SMS through
Fast2SMS (DLT). Nothing is sent until `SMS_API_KEY`, `SMS_SENDER_ID` and the
template ids are set; see the comments in `index.js`.

## Notes

- Run each clinic's service in **one place only**. Two copies with the same
  session knock each other off WhatsApp.
- Baileys is not WhatsApp's official API. Normal clinic messages are fine;
  bulk or spam-like sending can get the number banned.
