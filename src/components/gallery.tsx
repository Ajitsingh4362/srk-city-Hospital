"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryPhoto, Locale } from "@/content/site";

/**
 * Even photo grid (2 columns on phones, 3 on tablets, 4 on laptops; every 7th photo is
 * shown large) that opens a full-screen viewer:
 * arrow keys or swipe to move, Esc or a tap outside to close, thumbnails to jump.
 */
export function Gallery({ items, lang }: { items: GalleryPhoto[]; lang: Locale }) {
  const [i, setI] = useState<number | null>(null);
  const n = items.length;
  const go = useCallback((step: number) => setI((v) => (v === null ? v : (v + step + n) % n)), [n]);
  const touch = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [i, go]);

  // Keep the current thumbnail in view
  useEffect(() => {
    if (i === null) return;
    strip.current?.children[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [i]);

  const label = (k: number) => String(k + 1).padStart(2, "0");

  return (
    <>
      <div className="grid grid-flow-dense grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((g, k) => (
          <button
            key={g.src}
            onClick={() => setI(k)}
            style={{ "--d": `${(k % 4) * 70}ms` } as React.CSSProperties}
            className={`reveal group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-brand-950 text-left ring-1 ring-ink/[0.06] sm:rounded-[1.5rem] ${
              k % 7 === 0 ? "col-span-2 row-span-2 aspect-auto sm:aspect-auto" : ""
            }`}
          >
            <Image
              src={g.src}
              alt={g.alt[lang]}
              fill
              sizes={k % 7 === 0 ? "(min-width: 1024px) 640px, (min-width: 640px) 66vw, 100vw" : "(min-width: 1024px) 320px, (min-width: 640px) 33vw, 50vw"}
              className="object-cover transition duration-700 group-hover:scale-[1.04] group-hover:opacity-90"
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 font-display text-[11px] font-semibold text-brand-950 shadow-sm backdrop-blur sm:left-4 sm:top-4 sm:px-2.5 sm:py-1 sm:text-xs">
              {label(k)}
            </span>
            <span className="absolute right-4 top-4 hidden size-10 scale-75 items-center justify-center rounded-full bg-white/90 text-brand-950 opacity-0 shadow-sm transition duration-300 group-hover:scale-100 group-hover:opacity-100 sm:flex">
              <Expand className="size-4" />
            </span>
            {g.alt[lang] && (
              <span className="absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-brand-950/90 via-brand-950/40 p-3 pt-10 text-xs font-semibold text-white transition duration-500 sm:translate-y-2 sm:p-5 sm:pt-16 sm:text-[15px] sm:group-hover:translate-y-0">
                {g.alt[lang]}
              </span>
            )}
          </button>
        ))}
      </div>

      {i !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal
            aria-label={items[i].alt[lang]}
            className="fixed inset-0 z-[95] flex flex-col bg-brand-950/95 backdrop-blur-md"
            onClick={() => setI(null)}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            {/* Top bar: counter, caption, close */}
            <div className="flex items-center justify-between gap-4 px-5 pt-5 text-white" onClick={(e) => e.stopPropagation()}>
              <p className="min-w-0 text-sm">
                <span className="font-display font-semibold text-accent-500">{label(i)}</span>
                <span className="text-white/50"> / {label(n - 1)}</span>
                <span className="ml-3 hidden text-white/85 sm:inline">{items[i].alt[lang]}</span>
              </p>
              <button aria-label={lang === "hi" ? "बंद करें" : "Close"} onClick={() => setI(null)} className="rounded-full bg-white/10 p-3 transition hover:bg-white/20">
                <X className="size-5" />
              </button>
            </div>

            {/* Photo */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-20">
              <div key={items[i].src} className="lightbox-in relative h-full w-full" onClick={(e) => e.stopPropagation()}>
                <Image src={items[i].src} alt={items[i].alt[lang]} fill sizes="100vw" className="object-contain" priority />
              </div>
              <button
                aria-label={lang === "hi" ? "पिछली" : "Previous"}
                onClick={(e) => { e.stopPropagation(); go(-1); }}
                className="absolute left-3 hidden rounded-full bg-white/10 p-3.5 text-white transition hover:bg-white/20 sm:block"
              >
                <ChevronLeft />
              </button>
              <button
                aria-label={lang === "hi" ? "अगली" : "Next"}
                onClick={(e) => { e.stopPropagation(); go(1); }}
                className="absolute right-3 hidden rounded-full bg-white/10 p-3.5 text-white transition hover:bg-white/20 sm:block"
              >
                <ChevronRight />
              </button>
            </div>

            <p className="px-5 text-center text-sm text-white/85 sm:hidden" onClick={(e) => e.stopPropagation()}>{items[i].alt[lang]}</p>

            {/* Thumbnails */}
            <div ref={strip} className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto px-5 pb-5 pt-4" onClick={(e) => e.stopPropagation()}>
              {items.map((g, k) => (
                <button
                  key={g.src}
                  onClick={() => setI(k)}
                  aria-label={g.alt[lang]}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl transition ${k === i ? "ring-2 ring-accent-500" : "opacity-50 hover:opacity-90"}`}
                >
                  <Image src={g.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
