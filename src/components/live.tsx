"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";

/** Hero heading word that cycles through a list. */
export function RotatingWords({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* Widest word reserves the space so the layout does not jump */}
      {words.map((w, n) => (
        <span
          key={w}
          aria-hidden={n !== i}
          className={`text-gradient col-start-1 row-start-1 pr-2 italic transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
            n === i ? "translate-y-0 opacity-100" : n === (i + words.length - 1) % words.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

const OPD = { days: [1, 2, 3, 4, 5, 6], open: 10, close: 18 }; // keep in step with hospital.hours.opd

/** Live Indian time with emergency / OPD status. */
export function LiveStatus({ lang }: { lang: Locale }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const parts = now
    ? Object.fromEntries(
        new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", hour12: false })
          .formatToParts(now)
          .map((p) => [p.type, p.value]),
      )
    : null;
  const day = parts ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday) : -1;
  const hour = parts ? Number(parts.hour) % 24 : -1;
  const opdOpen = OPD.days.includes(day) && hour >= OPD.open && hour < OPD.close;
  const greeting =
    hour < 0 ? null
    : hour >= 5 && hour < 12 ? (lang === "hi" ? "सुप्रभात" : "Good morning")
    : hour >= 12 && hour < 17 ? (lang === "hi" ? "नमस्कार" : "Good afternoon")
    : hour >= 17 && hour < 21 ? (lang === "hi" ? "शुभ संध्या" : "Good evening")
    : (lang === "hi" ? "शुभ रात्रि — रात में भी हम जाग रहे हैं" : "Good night — we're awake for you");
  const time = now
    ? new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }).format(now)
    : "—";

  return (
    <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-white/80 px-4 py-3 text-sm ring-1 ring-ink/5 backdrop-blur">
      {greeting && <span className="w-full text-[13px] text-ink-soft">{greeting}</span>}
      <span className="font-display text-lg tabular-nums text-teal-950" suppressHydrationWarning>{time}</span>
      <span className="h-4 w-px bg-ink/10" />
      <span className="flex items-center gap-2 font-medium text-teal-800">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-emerald-500 animate-pulse-ring" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        {lang === "hi" ? "इमरजेंसी खुली" : "Emergency open"}
      </span>
      {now && (
        <span className={`flex items-center gap-2 ${opdOpen ? "text-teal-800" : "text-ink-soft"}`}>
          <span className={`size-2 rounded-full ${opdOpen ? "bg-emerald-500" : "bg-ink/25"}`} />
          {lang === "hi" ? (opdOpen ? "ओपीडी चालू" : "ओपीडी बंद") : opdOpen ? "OPD open" : "OPD closed"}
        </span>
      )}
    </div>
  );
}
