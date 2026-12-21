"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Smartphone, Wallet } from "lucide-react";
import { CONSULTATION_FEE, hospital, telHref, waHref, type Locale } from "@/content/site";

export type PayMode = "clinic" | "online";

/** Line saved in the appointment's message so the admin panel shows how the patient will pay. */
export const payNote = (mode: PayMode) =>
  mode === "online" ? `Payment: Online by UPI (₹${CONSULTATION_FEE} consultation fee)` : "Payment: At clinic";

/** "Pay at clinic" / "Pay online" choice shown in the booking forms. */
export function PayChoice({ lang, value, onChange, dark }: { lang: Locale; value: PayMode; onChange: (m: PayMode) => void; dark?: boolean }) {
  const hi = lang === "hi";
  const opts: { mode: PayMode; title: string; sub: string }[] = [
    { mode: "clinic", title: hi ? "क्लिनिक पर भुगतान" : "Pay at clinic", sub: hi ? "आने पर दें" : "Pay when you visit" },
    { mode: "online", title: hi ? "ऑनलाइन भुगतान" : "Pay online", sub: `₹${CONSULTATION_FEE} · UPI` },
  ];
  return (
    <fieldset>
      <legend className={`mb-1.5 block text-sm font-medium ${dark ? "text-white/80" : "text-ink-soft"}`}>
        {hi ? "भुगतान" : "Payment"} · {hi ? "परामर्श शुल्क" : "Consultation fee"} ₹{CONSULTATION_FEE}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {opts.map((o) => {
          const on = value === o.mode;
          return (
            <button
              key={o.mode}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.mode)}
              className={`rounded-xl px-3 py-2.5 text-left transition ${
                dark
                  ? on ? "bg-accent-500 text-white" : "bg-white/10 text-white/85 ring-1 ring-white/20 hover:bg-white/20"
                  : on ? "bg-brand-800 text-white" : "bg-white text-ink ring-1 ring-ink/10 hover:ring-brand-600"
              }`}
            >
              <span className="block text-sm font-semibold">{o.title}</span>
              <span className={`block text-xs ${on ? "text-white/80" : dark ? "text-white/60" : "text-ink-soft"}`}>{o.sub}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

type Pay = { stage: "loading" } | { stage: "error" } | { stage: "ready"; url: string; qr: string };

/** After an online-pay booking: UPI QR (and a "Pay with UPI app" button on phones). */
export function PayOnline({ lang, name, dark }: { lang: Locale; name: string; dark?: boolean }) {
  const hi = lang === "hi";
  const [pay, setPay] = useState<Pay>({ stage: "loading" });

  useEffect(() => {
    fetch("/api/payment")
      .then((r) => r.json())
      .then((r) => setPay(r.ok ? { stage: "ready", url: r.url, qr: r.qr } : { stage: "error" }))
      .catch(() => setPay({ stage: "error" }));
  }, []);

  const muted = dark ? "text-white/75" : "text-ink-soft";
  const paidText = `Namaste, I am ${name}. I have booked an appointment and paid the ₹${CONSULTATION_FEE} consultation fee by UPI.`;

  return (
    <div className={`mt-4 rounded-2xl p-4 text-center ${dark ? "bg-white/10 ring-1 ring-white/20" : "bg-brand-50 ring-1 ring-brand-600/15"}`}>
      <p className={`flex items-center justify-center gap-2 font-semibold ${dark ? "text-white" : "text-brand-950"}`}>
        <Wallet className="size-4" /> {hi ? "परामर्श शुल्क चुकाएँ" : "Pay consultation fee"} · ₹{CONSULTATION_FEE}
      </p>

      {pay.stage === "loading" && <p className={`py-6 text-sm ${muted}`}>{hi ? "तैयार हो रहा है…" : "Preparing payment…"}</p>}

      {pay.stage === "error" && (
        <p className={`py-4 text-sm ${muted}`}>
          {hi ? "अभी ऑनलाइन भुगतान उपलब्ध नहीं है। कृपया क्लिनिक पर भुगतान करें या कॉल करें:" : "Online payment isn't available right now. Please pay at the clinic or call"}{" "}
          <a href={telHref(hospital.phones[0])} className="font-semibold underline">{hospital.phones[0]}</a>
        </p>
      )}

      {pay.stage === "ready" && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- data URL */}
          <img src={pay.qr} alt={hi ? "भुगतान के लिए UPI QR कोड" : "UPI QR code for the consultation fee"} className="mx-auto mt-3 w-52 rounded-xl bg-white p-2" />
          <p className={`mt-2 text-xs ${muted}`}>
            {hi ? "PhonePe, Google Pay, Paytm या किसी भी UPI ऐप से स्कैन करें। राशि अपने-आप भर जाएगी।" : "Scan with PhonePe, Google Pay, Paytm or any UPI app. The amount is filled in."}
          </p>
          {(
            <a href={pay.url} className="mt-3 inline-flex lg:hidden w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-5 py-3 font-semibold text-white hover:bg-accent-600">
              <Smartphone className="size-4" /> {hi ? "UPI ऐप से भुगतान करें" : "Pay with UPI app"}
            </a>
          )}
          <a href={waHref(paidText)} target="_blank" rel="noopener" className={`mt-3 inline-flex items-center justify-center gap-1.5 text-sm font-semibold ${dark ? "text-white" : "text-brand-800"} hover:underline`}>
            <MessageCircle className="size-4" /> {hi ? "भुगतान कर दिया? व्हाट्सऐप पर बताएँ" : "Paid? Tell the hospital on WhatsApp"}
          </a>
        </>
      )}
    </div>
  );
}
