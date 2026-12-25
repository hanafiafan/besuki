"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { revealOnPhone } from "@/components/ui/Reveal";
import { onWide } from "@/lib/motion";

// Gerak halaman dalam. Di HP, unsur yang masuk sekali memakai gerak CSS yang ringan (revealOnPhone):
// - [data-g-portal]  : bingkai foto melebar mengikuti guliran, [data-g-img] di dalamnya mundur
// - [data-g-left/right] : masuk sekali dari sisi
// - [data-g-stagger] : [data-g-item] masuk berurutan, sekali
// - [data-g-fan]     : [data-g-card] dibagikan seperti kartu, sekali
// - [data-g-grow]   : [data-g-item] tumbuh dari bawah berurutan, sekali
// - [data-g-zoom]   : foto penuh mundur pelan saat bagiannya masuk
// - [data-g-drift]  : kolom bergeser beda laju (nilai = jarak px, layar lebar saja)
// - [data-g-slide]  : tulisan raksasa dekoratif bergeser mendatar (nilai = persen)
// - [data-g-ink]    : satu kalimat besar terisi kata demi kata, tuntas sebelum tengah layar
// Selain itu, teks dan formulir tidak diikat ke posisi gulir, supaya tidak tertahan setengah transparan.
export default function GsapPageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const light = revealOnPhone(el, "[data-g-left], [data-g-right], [data-g-stagger] [data-g-item], [data-g-fan] [data-g-card], [data-g-grow] [data-g-item]");

    const stop = onWide(({ gsap }) => {
    // Yang sudah terlihat saat dimuat dibiarkan apa adanya, tanpa kedip.
    // Semua posisi dibaca sekali di awal, sebelum ada gaya yang diubah.
    const lower = new Set(Array.from(el.querySelectorAll("[data-g-portal], [data-g-left], [data-g-right], [data-g-stagger], [data-g-fan], [data-g-grow], [data-g-ink]")).filter((node) => node.getBoundingClientRect().top > window.innerHeight * 0.9));
    const below = (node: Element) => lower.has(node);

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

      gsap.utils.toArray<HTMLElement>("[data-g-grow]", el).filter(below).forEach((group) => {
        gsap.from(group.querySelectorAll("[data-g-item]"), { clipPath: "inset(100% 0% 0% 0%)", stagger: 0.12, duration: 1, ease: "expo.out", clearProps: "clipPath", scrollTrigger: { trigger: group, start: "top 75%", once: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-g-zoom]", el).forEach((img) => {
        gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "top top", scrub: 0.6 } });
      });

      gsap.utils.toArray<HTMLElement>("[data-g-slide]", el).forEach((word) => {
        const d = Number(word.dataset.gSlide);
        gsap.fromTo(word, { xPercent: d }, { xPercent: -d, ease: "none", scrollTrigger: { trigger: word.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });

      gsap.utils.toArray<HTMLElement>("[data-g-ink]", el).filter(below).forEach((text) => {
        gsap.fromTo(text.children, { opacity: 0.3 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: text, start: "top 85%", end: "center 50%", scrub: 0.4 } });
      });

      gsap.matchMedia().add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-g-drift]", el).forEach((col) => {
          const d = Number(col.dataset.gDrift);
          gsap.fromTo(col, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: col.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      });
    }, el);

    return () => ctx.revert();
    });
    return () => { light(); stop(); };
  }, []);

  return <div ref={root}>{children}</div>;
}
