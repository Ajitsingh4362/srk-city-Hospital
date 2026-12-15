"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { waHref, visibleServices, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

export function AppointmentForm({ lang, defaultService }: { lang: Locale; defaultService?: string }) {
  const f = ui.form;
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toISOString().slice(0, 10);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const phone = data.phone.replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError(f.invalidPhone[lang]);
      return;
    }
    setError("");
    const service = visibleServices().find((s) => s.slug === data.service);
    const lines = [
      lang === "hi" ? "नमस्ते, मुझे अपॉइंटमेंट चाहिए।" : "Hello, I would like to book an appointment.",
      `${f.name[lang]}: ${data.name}`,
      `${f.phone[lang]}: ${phone}`,
      service && `${f.service[lang]}: ${service.title[lang]}`,
      data.date && `${f.date[lang]}: ${data.date}`,
      data.message && `${lang === "hi" ? "संदेश" : "Message"}: ${data.message}`,
    ].filter(Boolean);

    // Also record the request on the server (emails the hospital when configured).
    fetch("/api/appointment", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, phone, lang }),
      keepalive: true,
    }).catch(() => {});

    window.open(waHref(lines.join("\n")), "_blank", "noopener");
    setSent(true);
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
        {error && <p className="mb-3 text-sm font-medium text-alert">{error}</p>}
        {sent && (
          <p className="mb-3 flex items-center gap-2 text-sm font-medium text-brand-700">
            <CheckCircle2 className="size-4" /> {f.sent[lang]}
          </p>
        )}
        <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-900 sm:w-auto">
          <Send className="size-4" /> {f.submit[lang]}
        </button>
        <p className="mt-3 text-xs text-ink-soft">{f.note[lang]}</p>
      </div>
    </form>
  );
}
