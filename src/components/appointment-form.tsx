"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { hospital, visibleServices, type Locale } from "@/content/site";
import { ui } from "@/content/ui";
import { PayChoice, PayOnline, payNote, type PayMode } from "@/components/pay-online";

export function AppointmentForm({ lang, defaultService }: { lang: Locale; defaultService?: string }) {
  const f = ui.form;
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<PayMode>("clinic");
  const [payFor, setPayFor] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toISOString().slice(0, 10);
  }, []);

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
        body: JSON.stringify({ ...data, message: [payNote(mode), data.message?.trim()].filter(Boolean).join("\n"), phone, lang }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.saved === false) throw new Error("not saved");
      setSent(true);
      setPayFor(mode === "online" ? data.name.trim() : "");
      form.reset();
    } catch {
      setError(`${f.failed[lang]} ${hospital.phones[0]}`);
    } finally {
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink-soft/50 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10";
  const label = "mb-1.5 block text-sm font-medium text-ink-soft";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>{f.name[lang]} *</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>{f.phone[lang]} *</label>
        <input id="phone" name="phone" required inputMode="numeric" autoComplete="tel" placeholder="98XXXXXXXX" className={field} />
      </div>
      <div>
        <label htmlFor="service" className={label}>{f.service[lang]}</label>
        <select id="service" name="service" defaultValue={defaultService ?? ""} className={field}>
          <option value="">{f.servicePlaceholder[lang]}</option>
          {visibleServices().map((s) => (
            <option key={s.slug} value={s.slug}>{s.title[lang]}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="date" className={label}>{f.date[lang]}</label>
        <input id="date" name="date" type="date" ref={dateRef} className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>{f.message[lang]}</label>
        <textarea id="message" name="message" rows={3} className={field} />
      </div>
      <div className="sm:col-span-2">
        <PayChoice lang={lang} value={mode} onChange={setMode} />
      </div>
      <div className="sm:col-span-2">
        {error && <p className="mb-3 text-sm font-medium text-alert">{error}</p>}
        {sent && (
          <p className="mb-3 flex items-center gap-2 text-sm font-medium text-brand-700">
            <CheckCircle2 className="size-4" /> {f.sent[lang]}
          </p>
        )}
        {sent && payFor && <div className="mb-4"><PayOnline lang={lang} name={payFor} /></div>}
        <button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-900 disabled:opacity-60 sm:w-auto">
          <Send className="size-4" /> {busy ? f.sending[lang] : f.submit[lang]}
        </button>
        <p className="mt-3 text-xs text-ink-soft">{f.note[lang]}</p>
      </div>
    </form>
  );
}
