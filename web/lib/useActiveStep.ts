"use client";

import { useEffect, useRef, useState } from "react";

/** Indeks langkah yang sedang melintasi tengah layar. Tandai tiap langkah dengan `data-step`. */
export function useActiveStep<T extends HTMLElement>() {
  const root = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll("[data-step]"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(steps.indexOf(e.target)); }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return { root, active };
}
