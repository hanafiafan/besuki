"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

// Menghitung progres gulir kontinu (--p: 0..1, --c: -1..1 relatif ke tengah layar)
// hanya saat elemen berada di sekitar viewport agar tetap ringan 60fps.
export default function ScrollStage({
  children,
  as: Tag = "div",
  className = "",
  style,
  ...rest
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = false;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + r.height;
      const p = total > 0 ? Math.min(1, Math.max(0, (vh - r.top) / total)) : 0.5;
      const centerOffset = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      const c = Math.min(1, Math.max(-1, centerOffset));
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--c", c.toFixed(4));
    };

    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (active) update();
      },
      { rootMargin: "20% 0px 20% 0px" }
    );

    update();
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      {...rest}
      className={className}
      style={{ ["--p" as string]: 0.5, ["--c" as string]: 0, ...style }}
    >
      {children}
    </Tag>
  );
}
