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
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      triggers.forEach((tr) => tr.kill());
    };
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Navigasi bagian beranda"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-full border border-white/15 bg-navy-deep/75 px-2.5 py-3 shadow-[0_20px_40px_-16px_rgb(10_18_48/0.7)] backdrop-blur-md xl:flex"
    >
      {sections.map((s, i) => {
        const on = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => jump(s.id)}
            aria-current={on ? "true" : undefined}
            aria-label={`Lompat ke ${s.label}`}
            className="group relative flex items-center gap-2 py-1"
          >
            <span
              className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider transition-all duration-300 ${
                on
                  ? "translate-x-0 bg-amber text-navy-deep opacity-100 shadow-md"
                  : "translate-x-2 bg-navy-deep/90 text-white opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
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
