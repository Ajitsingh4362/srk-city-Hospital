"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Page-wide motion helpers, mounted once in the layout:
 * - `.reveal` elements fade up the first time they scroll into view;
 * - `.anim-zone` sections pause their looping animations while off screen (saves battery and CPU);
 * - on mouse devices, `.spotlight` cards glow and `.tilt` cards lean towards the pointer;
 *   inside a `.pointer-zone`, `.depth` layers drift with the pointer and `.pointer-glow` follows it;
 *   `.magnetic` buttons lean a little towards the pointer.
 * Content stays visible if JavaScript is off (see globals.css).
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            reveal.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const zones = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)),
      { rootMargin: "100px 0px" },
    );
    // Wait a frame so the new page's DOM is in place after client-side navigation.
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => reveal.observe(el));
      document.querySelectorAll(".anim-zone").forEach((el) => zones.observe(el));
    });
    // Content streamed in later (e.g. gallery photos loaded from the database) also gets revealed.
    const added = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(".reveal:not(.in)")) reveal.observe(node);
          node.querySelectorAll(".reveal:not(.in)").forEach((el) => reveal.observe(el));
        });
    });
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      added.disconnect();
      cancelAnimationFrame(raf);
      reveal.disconnect();
      zones.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilted: HTMLElement | null = null;
    let zone: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;
    const clearZone = () => {
      if (!zone) return;
      zone.classList.remove("pointer-on");
      zone.style.setProperty("--mx", "0");
      zone.style.setProperty("--my", "0");
      zone = null;
    };
    const clearMagnet = () => {
      if (!magnet) return;
      magnet.style.removeProperty("--tx");
      magnet.style.removeProperty("--ty");
      magnet = null;
    };
    const apply = () => {
      frame = 0;
      const e = last!;
      const target = e.target as Element | null;

      // .pointer-zone: layers marked .depth drift with the pointer, and a glow follows it
      const z = still ? null : target?.closest?.<HTMLElement>(".pointer-zone") ?? null;
      if (zone && zone !== z) clearZone();
      if (z) {
        const r = z.getBoundingClientRect();
        z.classList.add("pointer-on");
        z.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        z.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
        z.style.setProperty("--gx", `${e.clientX - r.left}px`);
        z.style.setProperty("--gy", `${e.clientY - r.top}px`);
        zone = z;
      }

      // .magnetic: the element leans a little towards the pointer
      const m = still ? null : target?.closest?.<HTMLElement>(".magnetic") ?? null;
      if (magnet && magnet !== m) clearMagnet();
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.setProperty("--tx", `${((e.clientX - r.left) / r.width - 0.5) * 14}px`);
        m.style.setProperty("--ty", `${((e.clientY - r.top) / r.height - 0.5) * 10}px`);
        magnet = m;
      }

      const spot = target?.closest?.<HTMLElement>(".spotlight");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--x", `${e.clientX - r.left}px`);
        spot.style.setProperty("--y", `${e.clientY - r.top}px`);
      }
      const tilt = target?.closest?.<HTMLElement>(".tilt") ?? null;
      if (tilted && tilted !== tilt) {
        tilted.style.removeProperty("--rx");
        tilted.style.removeProperty("--ry");
      }
      tilted = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        tilt.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
        tilt.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
      }
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    // Pointer left the window: let everything settle back
    const onLeave = () => {
      clearZone();
      clearMagnet();
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}

/** Thin bar at the top of the window showing how far the page has been read; also drives parallax. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layers = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      for (const el of layers) {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        el.style.transform = `translate3d(0, ${(r.top - window.innerHeight / 2) * Number(el.dataset.parallax)}px, 0) scale(1.12)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-brand-600 via-accent-500 to-accent-600" />
    </div>
  );
}
