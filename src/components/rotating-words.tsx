"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through `words`, sliding each one up into place. All words share one grid cell,
 * so the line keeps the height of the tallest word and the page never jumps.
 * With reduced motion turned on, it stays on the first word.
 */
export function RotatingWords({ words, interval = 2600, className = "" }: { words: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className={`inline-grid overflow-hidden pb-[0.12em] align-bottom ${className}`}>
      {/* The current word slides in from below and the previous one slides out upwards; the rest
          wait below without animating, so none of them crosses the line on its way back. */}
      {words.map((w, n) => (
        <span
          key={w}
          aria-hidden={n !== i}
          className={`[grid-area:1/1] ${
            n === i
              ? "translate-y-0 opacity-100 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              : n === (i - 1 + words.length) % words.length
                ? "-translate-y-full opacity-0 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                : "translate-y-full opacity-0 transition-none"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
