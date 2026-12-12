"use client";

import { useState } from "react";
import Link from "next/link";
import { Baby, Scale, ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";

const fmt = (d: Date, lang: Locale) =>
  new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" }).format(d);

export function HealthTools({ lang }: { lang: Locale }) {
  const hi = lang === "hi";
  const [tab, setTab] = useState<"due" | "bmi">("due");

  // Due date (Naegele's rule: LMP + 280 days)
  const [lmp, setLmp] = useState("");
  const [weeks, setWeeks] = useState<number | null>(null);
  const lmpDate = lmp ? new Date(lmp + "T00:00:00") : null;
  const due = lmpDate ? new Date(lmpDate.getTime() + 280 * 86400000) : null;
  const onLmp = (v: string) => {
    setLmp(v);
    setWeeks(v ? Math.floor((Date.now() - new Date(v + "T00:00:00").getTime()) / (7 * 86400000)) : null);
  };
  const validLmp = weeks !== null && weeks >= 0 && weeks <= 42;

  // BMI
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const bmi = Number(h) > 50 && Number(w) > 10 ? Number(w) / (Number(h) / 100) ** 2 : null;
  const band =
    bmi === null ? null
    : bmi < 18.5 ? { t: hi ? "कम वज़न" : "Underweight", c: "text-amber-600", p: 10 }
    : bmi < 25 ? { t: hi ? "सामान्य" : "Healthy", c: "text-emerald-600", p: 38 }
    : bmi < 30 ? { t: hi ? "अधिक वज़न" : "Overweight", c: "text-amber-600", p: 65 }
    : { t: hi ? "मोटापा" : "Obese", c: "text-alert", p: 90 };
  const pos = bmi === null ? 0 : Math.min(98, Math.max(2, ((bmi - 12) / (40 - 12)) * 100));

  const field =
    "w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-[15px] outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

  return (
    <div className="reveal overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.07] lg:grid lg:grid-cols-[0.8fr_1.2fr]">
      <div className="relative overflow-hidden bg-teal-800 p-8 text-white sm:p-10">
        <div className="dots absolute inset-0" aria-hidden />
        <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-coral-500">{hi ? "हेल्थ टूल्स" : "Health tools"}</p>
        <h2 className="relative mt-4 font-display text-4xl font-medium leading-tight">
          {hi ? "घर बैठे जानें, फिर डॉक्टर से मिलें" : "Check at home, then see the doctor"}
        </h2>
        <div className="relative mt-8 flex flex-col gap-2" role="tablist">
          {([
            ["due", Baby, hi ? "डिलीवरी की संभावित तारीख़" : "Pregnancy due date"],
            ["bmi", Scale, hi ? "बीएमआई (वज़न जाँच)" : "BMI calculator"],
          ] as const).map(([k, Icon, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left font-semibold transition ${
                tab === k ? "bg-white text-teal-950 shadow-xl" : "bg-white/5 text-white/80 hover:bg-white/10"
              }`}
            >
              <Icon className={`size-5 ${tab === k ? "text-coral-500" : ""}`} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 sm:p-10" role="tabpanel">
        {tab === "due" ? (
          <>
            <label htmlFor="lmp" className="mb-2 block font-medium text-teal-950">
              {hi ? "आख़िरी माहवारी (पीरियड) का पहला दिन" : "First day of your last period"}
            </label>
            <input id="lmp" type="date" value={lmp} onChange={(e) => onLmp(e.target.value)} className={`${field} max-w-xs`} />
            <div className="mt-8 min-h-40 rounded-3xl bg-sand p-7">
              {due && validLmp ? (
                <>
                  <p className="text-sm text-ink-soft">{hi ? "संभावित डिलीवरी तारीख़" : "Estimated due date"}</p>
                  <p className="mt-1 font-display text-4xl text-teal-950">{fmt(due, lang)}</p>
                  <p className="mt-3 text-teal-800">
                    {hi ? `आप लगभग ${weeks} हफ़्ते की गर्भवती हैं।` : `You are about ${weeks} weeks pregnant.`}
                  </p>
                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-teal-600 to-coral-500 transition-all duration-700" style={{ width: `${Math.min(100, (weeks! / 40) * 100)}%` }} />
                  </div>
                </>
              ) : (
                <p className="text-ink-soft">
                  {lmp
                    ? hi ? "कृपया पिछले 10 महीनों के भीतर की तारीख़ चुनें।" : "Please choose a date within the last 10 months."
                    : hi ? "तारीख़ चुनते ही यहाँ परिणाम दिखेगा।" : "Pick a date to see your result here."}
                </p>
              )}
            </div>
            <Link href={`/${lang}/services/maternity-delivery`} className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
              {hi ? "गर्भावस्था जाँच बुक करें" : "Book an antenatal check-up"} <ArrowRight className="size-4" />
            </Link>
          </>
        ) : (
          <>
            <div className="grid max-w-md grid-cols-2 gap-4">
              <div>
                <label htmlFor="ht" className="mb-2 block font-medium text-teal-950">{hi ? "लंबाई (सेमी)" : "Height (cm)"}</label>
                <input id="ht" inputMode="numeric" value={h} onChange={(e) => setH(e.target.value.replace(/[^\d.]/g, ""))} placeholder="165" className={field} />
              </div>
              <div>
                <label htmlFor="wt" className="mb-2 block font-medium text-teal-950">{hi ? "वज़न (किलो)" : "Weight (kg)"}</label>
                <input id="wt" inputMode="numeric" value={w} onChange={(e) => setW(e.target.value.replace(/[^\d.]/g, ""))} placeholder="62" className={field} />
              </div>
            </div>
            <div className="mt-8 min-h-40 rounded-3xl bg-sand p-7">
              {bmi && band ? (
                <>
                  <p className="text-sm text-ink-soft">BMI</p>
                  <p className="mt-1 font-display text-5xl text-teal-950">
                    {bmi.toFixed(1)} <span className={`text-2xl ${band.c}`}>{band.t}</span>
                  </p>
                  <div className="relative mt-6 h-2 rounded-full bg-gradient-to-r from-amber-400 via-emerald-500 via-40% to-alert">
                    <span className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-teal-950 shadow transition-all duration-700" style={{ left: `${pos}%` }} />
                  </div>
                </>
              ) : (
                <p className="text-ink-soft">{hi ? "लंबाई और वज़न डालें।" : "Enter your height and weight."}</p>
              )}
            </div>
            <Link href={`/${lang}/services/health-checkup`} className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
              {hi ? "टोटल हेल्थ चेकअप बुक करें" : "Book a full health check-up"} <ArrowRight className="size-4" />
            </Link>
          </>
        )}
        <p className="mt-4 text-xs text-ink-soft">
          {hi ? "यह केवल अनुमान है, डॉक्टर की सलाह का विकल्प नहीं।" : "An estimate only — not a substitute for medical advice."}
        </p>
      </div>
    </div>
  );
}
