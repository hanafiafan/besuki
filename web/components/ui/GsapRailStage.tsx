"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { revealOnPhone } from "@/components/ui/Reveal";
import { onWide } from "@/lib/motion";

// Pembungkus rel progres vertikal berbasis GSAP ScrollTrigger untuk halaman Proses Produksi & Alur Kerja.
export default function GsapRailStage({
  children,
  railColor = "bg-amber",
  trackColor = "bg-white/15",
  railLeftClass = "left-[calc(var(--gutter)+3rem)]",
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
    if (!el || !bar) return;

    const light = revealOnPhone(el, "[data-rail-item]");
    const stop = onWide(({ gsap }) => {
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
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 90%", once: true },
          }
        );
      });
    }, el);

    return () => ctx.revert();
    });
    return () => { light(); stop(); };
  }, []);

  return (
    <div ref={root} className="relative container-site">
      <span aria-hidden="true" className={`absolute bottom-24 top-24 hidden w-1 -translate-x-1/2 rounded-full md:block ${railLeftClass} ${trackColor}`}>
        <span ref={rail} className={`block size-full origin-top rounded-full will-change-transform ${railColor}`} style={{ transform: "scaleY(0)" }} />
      </span>
      {children}
    </div>
  );
}
