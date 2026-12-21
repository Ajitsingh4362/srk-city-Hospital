import { connection } from "next/server";
import { toDataURL } from "qrcode";
import { CONSULTATION_FEE } from "@/content/site";

/**
 * UPI payment link for the online consultation fee, built from the clinic's UPI ID
 * (Admin → Clinic Settings → UPI payments) via the public_upi_details function.
 */
export async function GET() {
  await connection(); // run on every request, so a UPI ID change in Clinic Settings shows at once
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const tenant = process.env.NEXT_PUBLIC_TENANT_SLUG;
  if (!url || !anon || !tenant) return Response.json({ ok: false, error: "not_configured" });
  try {
    const res = await fetch(`${url}/rest/v1/rpc/public_upi_details`, {
      method: "POST",
      headers: { apikey: anon, "Content-Type": "application/json" },
      body: JSON.stringify({ p_tenant_slug: tenant }),
      cache: "no-store",
    });
    const r = (await res.json()) as { ok?: boolean; upi_id?: string; upi_payee?: string | null };
    if (!res.ok || !r.ok || !r.upi_id) return Response.json({ ok: false, error: "no_upi" });
    const q = new URLSearchParams({
      pa: r.upi_id,
      pn: r.upi_payee || "SRK City Hospital",
      am: CONSULTATION_FEE.toFixed(2),
      cu: "INR",
      tn: "Consultation fee",
    });
    const upi = `upi://pay?${q.toString().replace(/\+/g, "%20").replace(/%40/g, "@")}`;
    const qr = await toDataURL(upi, { width: 300, margin: 1, color: { dark: "#0d2340", light: "#ffffff" } });
    return Response.json({ ok: true, amount: CONSULTATION_FEE, url: upi, qr });
  } catch {
    return Response.json({ ok: false, error: "failed" });
  }
}
