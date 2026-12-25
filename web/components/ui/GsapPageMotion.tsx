"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Gerak halaman dalam:
// - [data-g-portal]  : bingkai foto melebar mengikuti guliran, [data-g-img] di dalamnya mundur
// - [data-g-left/right] : masuk sekali dari sisi
// - [data-g-stagger] : [data-g-item] masuk berurutan, sekali
// - [data-g-fan]     : [data-g-card] dibagikan seperti kartu, sekali
// Teks dan formulir tidak pernah diikat ke posisi gulir, supaya tidak tertahan setengah transparan.
export default function GsapPageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Yang sudah terlihat saat dimuat dibiarkan apa adanya, tanpa kedip.
    const below = (node: Element) => node.getBoundingClientRect().top > window.innerHeight * 0.9;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-g-portal]", el).filter(below).forEach((portal) => {
        gsap.fromTo(
          portal,
          { clipPath: "inset(12% 10% 12% 10% round 2.5rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 1.75rem)", ease: "none", scrollTrigger: { trigger: portal, start: "top 92%", end: "center 55%", scrub: 0.6 } }
        );
        const img = portal.querySelector("[data-g-img]");
        if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: portal, start: "top bottom", end: "center 45%", scrub: 0.6 } });
      });

      const once = (trigger: Element) => ({ trigger, start: "top 88%", once: true });

      gsap.utils.toArray<HTMLElement>("[data-g-left], [data-g-right]", el).filter(below).forEach((node) => {
        gsap.from(node, { x: node.hasAttribute("data-g-left") ? -40 : 40, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: once(node) });
      });

      gsap.utils.toArray<HTMLElement>("[data-g-stagger]", el).filter(below).forEach((group) => {
        const items = group.querySelectorAll("[data-g-item]");
        if (items.length) gsap.from(items, { y: 32, opacity: 0, stagger: 0.07, duration: 0.6, ease: "power3.out", scrollTrigger: once(group) });
      });

      gsap.utils.toArray<HTMLElement>("[data-g-fan]", el).filter(below).forEach((group) => {
        const items = Array.from(group.querySelectorAll<HTMLElement>("[data-g-card]"));
        const mid = (items.length - 1) / 2;
        gsap.from(items, { x: (i) => (i - mid) * -60, y: 60, rotate: (i) => (i - mid) * 6, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: once(group) });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return <div ref={root}>{children}</div>;
}
