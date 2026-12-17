"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "pop" | "drop";

// Muncul saat digulir ke layar. Yang sudah terlihat saat dimuat dibiarkan tampil, tanpa kedip.
export default function Reveal({
  children, as = "div", variant = "up", delay = 0, className = "", style,
}: { children: ReactNode; as?: ElementType; variant?: Variant; delay?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.reveal = variant;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.in = "1"; io.disconnect(); }
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  return <Tag ref={ref} className={className} style={{ ...style, ["--d" as string]: `${delay}ms` }}>{children}</Tag>;
}
