"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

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

// Muncul saat digulir ke layar.
export default function Reveal({
  children, as = "div", variant = "up", delay = 0, className = "", style, ...rest
}: { children?: ReactNode; as?: ElementType; variant?: RevealVariant; delay?: number; className?: string; style?: CSSProperties } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    waiting.set(el, { variant, seen: false });
    observer().observe(el);
    return () => { waiting.delete(el); io?.unobserve(el); };
  }, [variant]);

  return <Tag ref={ref} {...rest} className={className} style={{ ...style, ["--d" as string]: `${delay}ms` }}>{children}</Tag>;
}
