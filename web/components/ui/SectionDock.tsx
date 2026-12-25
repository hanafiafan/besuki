"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: "sec-hero", label: "Beranda" },
  { id: "sec-produk", label: "Produk" },
  { id: "sec-dapur", label: "Dapur 6 Tahap" },
  { id: "sec-maklon", label: "Maklon" },
  { id: "sec-filosofi", label: "Filosofi" },
  { id: "sec-legalitas", label: "Legalitas" },
  { id: "sec-berita", label: "Berita" },
];

// Navigator seksi mengambang di tepi kanan (desktop): menandai bab aktif secara live saat digulir.
export default function SectionDock() {
  const [active, setActive] = useState(sections[0].id);
  const [hideOnFooter, setHideOnFooter] = useState(false);

  useEffect(() => {
    const triggers = sections.map((s) =>
      ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: "top 45%",
        end: "bottom 45%",
        refreshPriority: -1,
        onEnter: () => setActive(s.id),
        onEnterBack: () => setActive(s.id),
      })
    );
    const footer = document.getElementById("site-footer") ?? document.querySelector("footer");
    let observer: IntersectionObserver | undefined;
    if (footer) {
      observer = new IntersectionObserver(
        (entries) => setHideOnFooter(entries.some((e) => e.isIntersecting)),
        { threshold: 0.08 }
      );
      observer.observe(footer);
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      observer?.disconnect();
      triggers.forEach((tr) => tr.kill());
    };
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Navigasi bagian beranda"
      aria-hidden={hideOnFooter || undefined}
      className={`group/dock fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-full border border-white/15 bg-navy-deep/80 px-2 py-3 shadow-[0_20px_40px_-16px_rgb(10_18_48/0.7)] backdrop-blur-md transition-opacity duration-300 xl:flex ${
        hideOnFooter ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {sections.map((s, i) => {
        const on = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            tabIndex={hideOnFooter ? -1 : 0}
            onClick={() => jump(s.id)}
            aria-current={on ? "true" : undefined}
            aria-label={`Lompat ke ${s.label}`}
            className="group relative flex items-center gap-2 py-1"
          >
            <span
              className={`pointer-events-none absolute right-7 translate-x-2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                on ? "bg-amber text-navy-deep" : "bg-navy-deep/95 text-white"
              }`}
            >
              0{i + 1} · {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                on ? "h-6 w-2 bg-amber" : "size-2 bg-white/40 group-hover:bg-white"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
