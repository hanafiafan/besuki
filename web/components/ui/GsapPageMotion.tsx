"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Pembungkus GSAP ScrollTrigger serbaguna untuk halaman dalam:
// - [data-g-portal]    : Zoom-Through clip-path portal + inner [data-g-img] zoom-out
// - [data-g-left]      : Meluncur masuk dari kiri
// - [data-g-right]     : Meluncur masuk dari kanan
// - [data-g-stagger]   : Anak-anak [data-g-item] masuk bertahap dengan 3D lift
// - [data-g-fan]       : Kartu berderet masuk miring kiri/tengah/kanan
export default function GsapPageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-g-portal]", el).forEach((portal) => {
          gsap.fromTo(
            portal,
            { clipPath: "inset(12% 10% 12% 10% round 2.5rem)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
              ease: "none",
              scrollTrigger: { trigger: portal, start: "top 88%", end: "center 48%", scrub: 0.85 },
            }
          );
          const img = portal.querySelector("[data-g-img]");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.24 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: { trigger: portal, start: "top bottom", end: "bottom top", scrub: 0.85 },
              }
            );
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-g-left]", el).forEach((node) => {
          gsap.fromTo(
            node,
            { x: -48, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: node, start: "top 90%", end: "top 58%", scrub: 0.65 },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-g-right]", el).forEach((node) => {
          gsap.fromTo(
            node,
            { x: 48, opacity: 0.2 },
            {
              x: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: node, start: "top 90%", end: "top 58%", scrub: 0.65 },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-g-stagger]", el).forEach((group) => {
          const items = group.querySelectorAll("[data-g-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 36,
            scale: 0.96,
            opacity: 0,
            stagger: 0.07,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-g-fan]", el).forEach((group) => {
          const items = Array.from(group.querySelectorAll<HTMLElement>("[data-g-card]"));
          items.forEach((card, i) => {
            const mid = (items.length - 1) / 2;
            const offset = i - mid;
            gsap.fromTo(
              card,
              { x: offset * 40, y: 40, rotate: offset * 4, opacity: 0.2, scale: 0.94 },
              {
                x: 0,
                y: 0,
                rotate: 0,
                opacity: 1,
                scale: 1,
                ease: "power2.out",
                scrollTrigger: { trigger: group, start: "top 92%", end: "top 52%", scrub: 0.7 },
              }
            );
          });
        });
      }, el);

      return () => ctx.revert();
    });

    // Di mobile & tablet (< 1024px): hindari geser horizontal (x) agar tidak pernah memicu clipping kanan.
    mm.add("(max-width: 1023px)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-g-left], [data-g-right]", el).forEach((node) => {
          gsap.from(node, {
            y: 24,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: node, start: "top 92%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-g-stagger]", el).forEach((group) => {
          const items = group.querySelectorAll("[data-g-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 24,
            opacity: 0,
            stagger: 0.06,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 92%", once: true },
          });
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return <div ref={root}>{children}</div>;
}
