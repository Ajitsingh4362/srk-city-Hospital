"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, Phone, RotateCcw, Send, Siren } from "lucide-react";
import { hospital, telHref, visibleServices, type Locale } from "@/content/site";
import { ui } from "@/content/ui";
import { PayChoice, PayOnline, payNote, type PayMode } from "@/components/pay-online";

const DAYS = [
  { offset: 0, en: "Today", hi: "आज" },
  { offset: 1, en: "Tomorrow", hi: "कल" },
  { offset: 2, en: "Day after", hi: "परसों" },
] as const;

/** YYYY-MM-DD in India, `offset` days from today. */
function istDate(offset: number) {
  return new Date(Date.now() + offset * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

/** Booking card for the home hero: department, day, name and phone, sent to the hospital's admin panel. */
export function QuickBook({ lang }: { lang: Locale }) {
  const f = ui.form;
  const hi = lang === "hi";
  const [day, setDay] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [bookedName, setBookedName] = useState("");
  const [mode, setMode] = useState<PayMode>("clinic");
  const [paidOnline, setPaidOnline] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const phone = data.phone.replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError(f.invalidPhone[lang]);
      return;
    }
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, message: payNote(mode), phone, date: istDate(day), lang }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.saved === false) throw new Error("not saved");
      setBookedName(data.name.trim());
      setPaidOnline(mode === "online");
    } catch {
      setError(`${f.failed[lang]} ${hospital.phones[0]}`);
    } finally {
      setBusy(false);
    }
  }

  const card = "beam rounded-[1.75rem] bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-xl sm:p-6";
  const field =
    "w-full rounded-xl bg-white/95 px-4 py-3 text-[15px] text-ink outline-none ring-1 ring-ink/10 transition placeholder:text-ink-soft/60 focus:ring-2 focus:ring-accent-500";

  const emergency = (
    <a href={telHref(hospital.emergencyPhone)} className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-white/80 hover:text-white">
      <Siren className="size-4 text-[#ffb4a8]" />
      {hi ? "इमरजेंसी? सीधे कॉल करें" : "Emergency? Call now"} <span className="font-semibold text-white">{hospital.emergencyPhone}</span>
    </a>
  );

  if (bookedName) {
    return (
      <div className={card} role="status">
        <div className="flex flex-col items-center py-2 text-center text-white">
          <span className="flex size-14 items-center justify-center rounded-full bg-emerald-400/20 ring-1 ring-emerald-300/40">
            <CheckCircle2 className="size-8 text-emerald-300" />
          </span>
          <p className="mt-4 font-display text-xl font-semibold">{hi ? "बुकिंग मिल गई!" : "Booking received!"}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80">
            {hi
              ? `${bookedName} जी, अस्पताल जल्द ही आपको कॉल करके समय की पुष्टि करेगा।`
              : `Thank you, ${bookedName}. The hospital will call you shortly to confirm the time.`}
          </p>
          {paidOnline && <div className="w-full"><PayOnline lang={lang} name={bookedName} dark /></div>}
          <a href={telHref(hospital.phones[0])} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-900">
            <Phone className="size-4" /> {hospital.phones[0]}
          </a>
          <button type="button" onClick={() => { setBookedName(""); setDay(0); setMode("clinic"); }} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white/75 hover:text-white">
            <RotateCcw className="size-3.5" /> {hi ? "एक और बुकिंग करें" : "Book another"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={card}>
      <p className="flex items-center gap-2 font-semibold text-white">
        <CalendarCheck className="size-5 text-accent-500" /> {f.title[lang]}
      </p>
      <p className="mt-1 text-sm text-white/70">
        {hi ? "क्लिनिक पर या ऑनलाइन भुगतान · अस्पताल कॉल करके पुष्टि करेगा" : "Pay at clinic or online · the hospital calls to confirm"}
      </p>

      <div className="mt-4 grid gap-2.5">
        <label className="sr-only" htmlFor="qb-service">{f.service[lang]}</label>
        <select id="qb-service" name="service" defaultValue="" className={field}>
          <option value="">{f.servicePlaceholder[lang]}</option>
          {visibleServices().map((s) => (
            <option key={s.slug} value={s.slug}>{s.title[lang]}</option>
          ))}
        </select>

        <fieldset>
          <legend className="sr-only">{f.date[lang]}</legend>
          <div className="grid grid-cols-3 gap-2">
            {DAYS.map((d) => (
              <button
                key={d.offset}
                type="button"
                aria-pressed={day === d.offset}
                onClick={() => setDay(d.offset)}
                className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                  day === d.offset ? "bg-accent-500 text-white" : "bg-white/10 text-white/85 ring-1 ring-white/20 hover:bg-white/20"
                }`}
              >
                {d[lang]}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="sr-only" htmlFor="qb-name">{f.name[lang]}</label>
        <input id="qb-name" name="name" required autoComplete="name" placeholder={f.name[lang]} className={field} />

        <label className="sr-only" htmlFor="qb-phone">{f.phone[lang]}</label>
        <div className="flex overflow-hidden rounded-xl bg-white/95 ring-1 ring-ink/10 focus-within:ring-2 focus-within:ring-accent-500">
          <span className="flex items-center border-r border-ink/10 px-3 text-[15px] font-medium text-ink-soft">+91</span>
          <input
            id="qb-phone"
            name="phone"
            required
            type="tel"
            inputMode="numeric"
            maxLength={14}
            autoComplete="tel-national"
            placeholder={f.phone[lang]}
            className="w-full bg-transparent px-3 py-3 text-[15px] text-ink outline-none placeholder:text-ink-soft/60"
          />
        </div>

        <PayChoice lang={lang} value={mode} onChange={setMode} dark />
      </div>

      {error && <p className="mt-2 text-sm font-medium text-[#ffb4a8]">{error}</p>}

      <button
        disabled={busy}
        className="shine shine-delay group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 font-semibold text-white transition hover:bg-accent-600 disabled:opacity-60"
      >
        <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
        {busy ? f.sending[lang] : f.submit[lang]}
      </button>

      {emergency}
    </form>
  );
}
