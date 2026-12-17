import { after } from "next/server";
import { services } from "@/content/site";

/**
 * Receives appointment requests from the website form.
 * - Saves them to the clinic database (admin panel → Appointments, with a live
 *   notification) through the public_book_appointment function, when
 *   NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY / NEXT_PUBLIC_TENANT_SLUG are set.
 * - Emails the hospital via Resend when RESEND_API_KEY and APPOINTMENT_EMAIL are set.
 * - Once saved, asks the clinic's WhatsApp notifier (tenants.notifier_url, set in
 *   Clinic Settings) to send the patient the "we got your request" message. The
 *   notifier builds that text itself from the saved booking.
 */
export async function POST(request: Request) {
  let data: Record<string, string>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const clean = (v: unknown, max = 500) => String(v ?? "").replace(/[<>]/g, "").slice(0, max).trim();
  const entry = {
    name: clean(data.name, 100),
    phone: clean(data.phone, 15),
    service: clean(data.service, 60),
    date: clean(data.date, 20),
    message: clean(data.message),
  };
  if (!entry.name || !/^\d{10}$/.test(entry.phone)) return Response.json({ ok: false }, { status: 422 });

  const serviceTitle = services.find((s) => s.slug === entry.service)?.title.en ?? entry.service;
  const tasks: Promise<unknown>[] = [];

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const tenant = process.env.NEXT_PUBLIC_TENANT_SLUG;
  let saved: boolean | null = null;
  if (url && anon && tenant) {
    tasks.push(
      fetch(`${url}/rest/v1/rpc/public_book_appointment`, {
        method: "POST",
        // Works with the new publishable key (sb_publishable_...) and the legacy anon key
        headers: { apikey: anon, "Content-Type": "application/json" },
        body: JSON.stringify({
          p_tenant_slug: tenant,
          p_name: entry.name,
          p_phone: entry.phone,
          p_service: serviceTitle || null,
          p_message: entry.message || null,
          p_preferred_date: /^\d{4}-\d{2}-\d{2}$/.test(entry.date) ? entry.date : null,
        }),
      })
        .then((r) => r.json())
        .then((r) => { saved = Boolean(r?.ok); })
        .catch(() => { saved = false; }),
    );
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.APPOINTMENT_EMAIL;
  if (key && to) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.APPOINTMENT_FROM ?? "SRK City Hospital <onboarding@resend.dev>",
          to: [to],
          subject: `New appointment request: ${entry.name}`,
          text: Object.entries({ ...entry, service: serviceTitle }).map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
        }),
      }).catch(() => {}),
    );
  }

  await Promise.all(tasks);

  if (saved && url && anon && tenant) {
    // After the response: the notifier on Render's free tier can take ~30s to wake up.
    after(() => sendBookingConfirmation(url, anon, tenant, entry.phone));
  }
  return Response.json({ ok: true, saved });
}

async function sendBookingConfirmation(url: string, anon: string, tenant: string, phone: string) {
  try {
    const res = await fetch(`${url}/rest/v1/tenants?slug=eq.${encodeURIComponent(tenant)}&select=notifier_url`, {
      headers: { apikey: anon },
    });
    const [row] = (await res.json()) as { notifier_url?: string | null }[];
    const notifier = row?.notifier_url?.replace(/\/$/, "");
    if (!notifier) return;
    await fetch(`${notifier}/notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ number: `91${phone}`, type: "booking_confirmation" }),
      signal: AbortSignal.timeout(55_000),
    });
  } catch {
    // The booking is saved either way; the admin panel shows it.
  }
}
