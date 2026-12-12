/**
 * Receives appointment requests from the website form.
 * Phase 1: emails the hospital via Resend when RESEND_API_KEY and APPOINTMENT_EMAIL are set
 * (the patient is sent to WhatsApp either way). Phase 2: save to the database for the admin panel.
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

  const key = process.env.RESEND_API_KEY;
  const to = process.env.APPOINTMENT_EMAIL;
  if (key && to) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.APPOINTMENT_FROM ?? "SRK City Hospital <onboarding@resend.dev>",
        to: [to],
        subject: `New appointment request: ${entry.name}`,
        text: Object.entries(entry).map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
      }),
    }).catch(() => {});
  }
  return Response.json({ ok: true });
}
