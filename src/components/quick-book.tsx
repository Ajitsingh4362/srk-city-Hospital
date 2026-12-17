"use client";

import { useState } from "react";
import { CalendarCheck, Send } from "lucide-react";
import { hospital, visibleServices, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

/** Compact booking card for the home hero: department, name and phone, sent to the hospital. */
export function QuickBook({ lang }: { lang: Locale }) {
  const f = ui.form;
  const hi = lang === "hi";
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const phone = data.phone.replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError(f.invalidPhone[lang]);
      return;
    }
    setError("");
    setBusy(true);
    setSent(false);
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, phone, lang }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.saved === false) throw new Error("not saved");
      setSent(true);
      form.reset();
    } catch {
      setError(`${f.failed[lang]} ${hospital.phones[0]}`);
    } finally {
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-xl bg-white/95 px-4 py-3 text-[15px] text-ink outline-none ring-1 ring-ink/10 transition placeholder:text-ink-soft/60 focus:ring-2 focus:ring-accent-500";

  return (
    <form onSubmit={onSubmit} className="beam rounded-[1.75rem] bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-xl sm:p-6">
      <p className="flex items-center gap-2 font-semibold text-white">
        <CalendarCheck className="size-5 text-accent-500" /> {hi ? "जल्दी अपॉइंटमेंट" : "Quick appointment"}
      </p>
      <div className="mt-4 grid gap-2.5">
        <label className="sr-only" htmlFor="qb-service">{f.service[lang]}</label>
        <select id="qb-service" name="service" defaultValue="" className={field}>
          <option value="">{f.servicePlaceholder[lang]}</option>
          {visibleServices().map((s) => (
            <option key={s.slug} value={s.slug}>{s.title[lang]}</option>
          ))}
        </select>
        <label className="sr-only" htmlFor="qb-name">{f.name[lang]}</label>
        <input id="qb-name" name="name" required autoComplete="name" placeholder={f.name[lang]} className={field} />
        <label className="sr-only" htmlFor="qb-phone">{f.phone[lang]}</label>
        <input id="qb-phone" name="phone" required inputMode="numeric" autoComplete="tel" placeholder={f.phone[lang]} className={field} />
      </div>
      {error && <p className="mt-2 text-sm font-medium text-[#ffb4a8]">{error}</p>}
      {sent && <p className="mt-2 text-sm font-medium text-emerald-300">{f.sent[lang]}</p>}
      <button disabled={busy} className="shine shine-delay group mt-4 disabled:opacity-60 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 font-semibold text-white transition hover:bg-accent-600">
        <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" /> {busy ? f.sending[lang] : f.submit[lang]}
      </button>
    </form>
  );
}
