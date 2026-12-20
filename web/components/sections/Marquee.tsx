"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { burst } from "@/lib/shapes";

gsap.registerPlugin(ScrollTrigger);

const wordsTop = ["Sejak 1984", "Abon Sapi", "BPOM RI MD", "OEM & Maklon", "Dukuh Besuki"];
const wordsBottom = ["Halal BPJPH", "62 Produk", "Abon Ayam", "Dendeng Sapi", "Standar CPPOB", "Ampel Boyolali"];
const star = burst(8, 0.55);

// Dua pita kinetik berlawanan arah yang langsung terakselerasi oleh guliran (GSAP ScrollTrigger).
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-mq='top']",
        { xPercent: 0 },
        {
          xPercent: -24,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );
      gsap.fromTo(
        "[data-mq='bot']",
        { xPercent: -24 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const renderRow = (list: string[], accentOdd: string, accentEven: string) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {[...list, ...list, ...list].map((w, i) => (
        <li key={`${w}-${i}`} className="flex items-center gap-8">
          <span className={`display text-4xl md:text-6xl ${i % 2 ? accentOdd : accentEven}`}>{w}</span>
          <span className="size-5 bg-amber-soft" style={{ clipPath: star }} />
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={root} className="overflow-hidden bg-navy-deep" role="group" aria-label="Produk dan sertifikasi Besuki">
      <div className="border-b border-white/10 py-4 md:py-5">
        <div data-mq="top" className="flex w-max will-change-transform">
          {renderRow(wordsTop, "text-white", "text-amber")}
        </div>
      </div>
      <div className="bg-brick py-4 md:py-5">
        <div data-mq="bot" className="flex w-max will-change-transform">
          {renderRow(wordsBottom, "text-white", "text-navy-deep")}
        </div>
      </div>
    </div>
  );
}
