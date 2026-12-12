"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";

const CYCLE = 12_000; // 4s in, 2s hold, 6s out
const phaseAt = (ms: number) => {
  const t = ms % CYCLE;
  return t < 4000 ? 0 : t < 6000 ? 1 : 2;
};

/** Guided breathing circle: grows on the in-breath, rests, softens on the out-breath. */
export function Breathe({ lang }: { lang: Locale }) {
  const hi = lang === "hi";
  const labels = hi ? ["साँस लें…", "रुकें…", "धीरे छोड़ें…"] : ["Breathe in…", "Hold…", "Breathe out slowly…"];
  const [phase, setPhase] = useState(0);
  const [start] = useState(() => (typeof performance === "undefined" ? 0 : performance.now()));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPhase(phaseAt(performance.now() - start)), 200);
    return () => clearInterval(id);
  }, [start]);

  return (
    <div className="relative mx-auto flex size-72 items-center justify-center sm:size-80" aria-live="polite">
      <span className="breathe-ring absolute inset-0 rounded-full bg-teal-600/10" />
      <span className="breathe-ring absolute inset-6 rounded-full bg-teal-600/10 [animation-delay:150ms]" />
      <span className="breathe-core absolute inset-14 rounded-full bg-gradient-to-br from-[#bfe3dc] via-[#e7f3ef] to-[#fde4dc] shadow-[0_30px_80px_-20px_rgba(18,130,125,0.45)]" />
      <span className="relative font-display text-2xl text-teal-900 transition-opacity duration-700">{labels[phase]}</span>
    </div>
  );
}
