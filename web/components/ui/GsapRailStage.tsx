"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Pembungkus rel progres vertikal berbasis GSAP ScrollTrigger untuk halaman Proses Produksi & Alur Kerja.
export default function GsapRailStage({
  children,
  railColor = "bg-amber",
  trackColor = "bg-white/15",
  railLeftClass = "left-[6.5rem]",
}: {
  children: ReactNode;
  railColor?: string;
  trackColor?: string;
  railLeftClass?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const bar = rail.current;
    if (!el || !bar || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-rail-item]", el).forEach((item) => {
        gsap.fromTo(
          item,
          { y: 48, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              end: "top 52%",
              scrub: 0.7,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative mx-auto max-w-[1400px]">
      <span aria-hidden="true" className={`absolute bottom-24 top-24 hidden w-1 -translate-x-1/2 rounded-full md:block ${railLeftClass} ${trackColor}`}>
        <span ref={rail} className={`block size-full origin-top rounded-full will-change-transform ${railColor}`} style={{ transform: "scaleY(0)" }} />
      </span>
      {children}
    </div>
  );
}
