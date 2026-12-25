"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

export type RevealVariant =
  | "up"
  | "left"
  | "right"
  | "pop"
  | "drop"
  | "wipe"
  | "blur"
  | "words"
  | "draw"
  | "line"
  | "curtain"
  | "fold"
  | "tilt-l"
  | "tilt-r"
  | "zoom-out"
  | "rise-scale"
  | "skew";

// Muncul saat digulir ke layar. Yang sudah terlihat saat dimuat dibiarkan tampil, tanpa kedip.
export default function Reveal({
  children, as = "div", variant = "up", delay = 0, className = "", style, ...rest
}: { children?: ReactNode; as?: ElementType; variant?: RevealVariant; delay?: number; className?: string; style?: CSSProperties } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.98) return;
    el.dataset.reveal = variant;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.in = "1"; io.disconnect(); }
    }, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  return <Tag ref={ref} {...rest} className={className} style={{ ...style, ["--d" as string]: `${delay}ms` }}>{children}</Tag>;
}
