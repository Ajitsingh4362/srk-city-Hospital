"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Locale, L } from "@/content/site";

/** Photo grid that opens a full-screen viewer (arrow keys, Esc to close). */
export function Gallery({ items, lang }: { items: { src: string; alt: L }[]; lang: Locale }) {
  const [i, setI] = useState<number | null>(null);
  const n = items.length;

  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((v) => (v! + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v! - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [i, n]);

  return (
    <>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {items.map((g, k) => (
          <button key={g.src} onClick={() => setI(k)} className="reveal group relative aspect-[3/4] overflow-hidden rounded-3xl text-left">
            <Image src={g.src} alt={g.alt[lang]} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/80 p-5 pt-16 text-sm font-medium text-white">{g.alt[lang]}</span>
          </button>
        ))}
      </div>

      {i !== null && createPortal(
        <div role="dialog" aria-modal className="fixed inset-0 z-[90] flex items-center justify-center bg-teal-950/95 p-4 backdrop-blur" onClick={() => setI(null)}>
          <div className="lightbox-in relative h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={items[i].src} alt={items[i].alt[lang]} fill sizes="90vw" className="object-contain" />
          </div>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/80">{items[i].alt[lang]} · {i + 1}/{n}</p>
          <button aria-label="Close" onClick={() => setI(null)} className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><X /></button>
          <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); setI((i - 1 + n) % n); }} className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><ChevronLeft /></button>
          <button aria-label="Next" onClick={(e) => { e.stopPropagation(); setI((i + 1) % n); }} className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><ChevronRight /></button>
        </div>,
        document.body,
      )}
    </>
  );
}
