"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { pageReady } from "@/lib/motion";

export type RevealVariant = "up" | "left" | "right" | "pop" | "words" | "line" | "fold" | "tilt-l" | "tilt-r" | "rise-scale" | "unwrap";

// Satu pengamat untuk semua elemen. Posisi dibaca dari laporannya, bukan diukur satu per satu,
// karena mengukur bergantian dengan mengubah gaya memaksa browser menata ulang halaman berkali-kali.
const waiting = new Map<Element, { variant: RevealVariant; seen: boolean }>();
let io: IntersectionObserver | undefined;

function observer() {
  return (io ??= new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      const w = waiting.get(el);
      if (!w) continue;
      if (!w.seen) {
        w.seen = true;
        // Yang sudah terlihat saat dimuat dibiarkan tampil, tanpa kedip.
        if (!e.isIntersecting && e.boundingClientRect.top > window.innerHeight * 0.92) { el.dataset.reveal = w.variant; continue; }
      } else if (!e.isIntersecting) continue;
      else el.dataset.in = "1";
      waiting.delete(el);
      io?.unobserve(el);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }));
}

// Mulai mengamati setelah halaman selesai ditata, karena bagian yang ditunda belum punya posisi.
function watch(el: HTMLElement, variant: RevealVariant) {
  let gone = false;
  pageReady().then(() => {
    if (gone) return;
    waiting.set(el, { variant, seen: false });
    observer().observe(el);
  });
  return () => { gone = true; waiting.delete(el); io?.unobserve(el); };
}

/** Pengganti ringan gerak GSAP di HP: unsur yang cocok muncul sekali saat digulir, bersusulan dalam kelompoknya. */
export function revealOnPhone(root: HTMLElement, selector: string, variant: RevealVariant = "up") {
  if (!window.matchMedia("(max-width: 767px) and (prefers-reduced-motion: no-preference)").matches) return () => {};
  const stops = Array.from(root.querySelectorAll<HTMLElement>(selector)).map((el) => {
    el.style.setProperty("--d", `${(Array.prototype.indexOf.call(el.parentElement?.children ?? [], el) % 3) * 70}ms`);
    return watch(el, variant);
  });
  return () => stops.forEach((stop) => stop());
}

// Muncul saat digulir ke layar.
export default function Reveal({
  children, as = "div", variant = "up", delay = 0, className = "", style, ...rest
}: { children?: ReactNode; as?: ElementType; variant?: RevealVariant; delay?: number; className?: string; style?: CSSProperties } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return watch(el, variant);
  }, [variant]);

  return <Tag ref={ref} {...rest} className={className} style={{ ...style, ["--d" as string]: `${delay}ms` }}>{children}</Tag>;
}
