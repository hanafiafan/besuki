"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Panel from "@/components/ui/Panel";
import Seal from "@/components/ui/Seal";
import { Words } from "@/components/ui/Title";
import { onWide } from "@/lib/motion";

const bgs = {
  cobalt: {
    panel: "bg-cobalt text-white",
    seal: "text-navy-deep",
    card: "border-white/15 bg-navy-deep/30 text-white",
    chip: "border-white/12 bg-white/8 text-white",
    num: "text-amber",
    muted: "text-white/70",
    divider: "border-white/12",
  },
  navy: {
    panel: "bg-navy text-white",
    seal: "text-cobalt",
    card: "border-white/15 bg-white/[0.06] text-white",
    chip: "border-white/12 bg-white/[0.07] text-white",
    num: "text-amber",
    muted: "text-white/65",
    divider: "border-white/12",
  },
  brown: {
    panel: "bg-brown text-white",
    seal: "text-navy-deep",
    card: "border-white/15 bg-navy-deep/25 text-white",
    chip: "border-white/12 bg-white/10 text-white",
    num: "text-amber-soft",
    muted: "text-white/70",
    divider: "border-white/12",
  },
  amber: {
    panel: "bg-amber text-navy-deep",
    seal: "text-navy",
    card: "border-navy-deep/15 bg-white/55 text-navy-deep",
    chip: "border-navy-deep/12 bg-white/75 text-navy-deep",
    num: "text-cobalt",
    muted: "text-navy-deep/70",
    divider: "border-navy-deep/12",
  },
};

const fans: Record<number, string[]> = {
  1: ["left-[22%] top-[16%] w-[52%] rotate-[-5deg]"],
  2: ["left-[6%] top-[24%] w-[44%] rotate-[-8deg]", "left-[44%] top-[16%] w-[44%] rotate-[6deg]"],
  3: ["left-[2%] top-[30%] w-[38%] rotate-[-10deg]", "left-[56%] top-[32%] w-[38%] rotate-[9deg]", "left-[28%] top-[18%] w-[40%] rotate-[-2deg]"],
};

// Tiga bentuk, dipilih menurut tugas halaman:
// - `photo`: satu foto besar bertepi gerigi sachet, untuk halaman cerita dan tempat.
// - `images`: kipas foto, untuk produk dan galeri.
// - `pita`: panel ringkasan poin terstruktur di sisi kanan (menggantikan pita diagonal yang bertabrakan dengan navbar).
export default function PageHero({
  title, lead, bg = "cobalt", images = [], photo, pita,
}: { title: string; lead?: string; bg?: keyof typeof bgs; images?: string[]; photo?: string; pita?: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const shown = [...new Set(images)].slice(0, 3);
  const slots = fans[shown.length] ?? [];
  const tone = bgs[bg];
  const hasRightPanel = Boolean(photo || shown.length || (pita && pita.length > 0));

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    return onWide(({ gsap }) => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.85 },
        });
        if (el.querySelector("[data-ph-photo]")) tl.to("[data-ph-photo]", { yPercent: 8, ease: "none" }, 0);
        if (el.querySelector("[data-ph-seal]")) tl.to("[data-ph-seal]", { y: -70, rotate: 90, ease: "none" }, 0);

        gsap.utils.toArray<HTMLElement>("[data-ph-card]").forEach((card, i) => {
          tl.to(
            card,
            {
              y: -55 - i * 24,
              x: i === 0 ? -36 : i === 1 ? 36 : 0,
              rotate: i === 0 ? -18 : i === 1 ? 18 : -6,
              ease: "none",
            },
            0
          );
        });
      }, el);

      return () => ctx.revert();
    });
  }, []);

  return (
    <div ref={root}>
      <Panel className={`relative overflow-hidden ${tone.panel}`}>
        <div
          className={`container-site grid items-end gap-8 ${
            photo || shown.length
              ? "md:min-h-[34rem] md:grid-cols-[1.15fr_1fr]"
              : pita && pita.length > 0
                ? "md:grid-cols-[1.1fr_0.9fr] md:items-center md:pb-14 md:pt-40"
                : ""
          }`}
        >
          <div
            className={`relative z-10 pt-32 md:pr-6 ${
              photo || shown.length
                ? "pb-10 md:pb-16 md:pt-48"
                : pita && pita.length > 0
                  ? "pb-2 md:py-4"
                  : "pb-10 md:pb-14 md:pt-44"
            }`}
          >
            {/* Lebar judul dalam em, bukan ch: ch berubah saat huruf asli menggantikan cadangan, dan judulnya ikut berganti baris. */}
            <h1 className={`display words text-[clamp(2.5rem,7vw,5.5rem)] ${hasRightPanel ? "max-w-[6.2em] lg:max-w-[5.6em]" : "max-w-[11em]"}`}>
              <Words text={title} />
            </h1>
            {lead && (
              <p className="rise rise-3 mt-4 max-w-xl text-base leading-relaxed opacity-90 sm:text-lg md:mt-6 md:text-xl">
                {lead}
              </p>
            )}
          </div>

          {!photo && shown.length === 0 && pita && pita.length > 0 && (
            <div className="relative z-10 pb-10 md:pb-0">
              <div className={`rounded-[1.5rem] border p-5 backdrop-blur-sm sm:p-6 ${tone.card}`}>
                <div className={`mb-4 flex items-center justify-between gap-3 border-b pb-3 ${tone.divider}`}>
                  <span className={`text-[11px] font-bold uppercase tracking-[0.16em] ${tone.muted}`}>
                    Ringkasan Poin
                  </span>
                  <span className={`font-mono text-xs font-bold ${tone.num}`}>
                    {String(pita.length).padStart(2, "0")} ITEM
                  </span>
                </div>
                <ol className={`grid gap-2.5 ${pita.length > 4 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
                  {pita.map((item, idx) => (
                    <li
                      key={item}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-semibold leading-snug ${tone.chip}`}
                    >
                      <span className={`font-mono text-xs font-extrabold ${tone.num}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ol>
                <div className={`mt-4 flex items-center justify-between border-t pt-3 text-[11px] font-medium ${tone.divider} ${tone.muted}`}>
                  <span>CV Besuki Jaya Hanuris Sejahtera</span>
                  <span>Sejak 1984</span>
                </div>
              </div>
            </div>
          )}

          {shown.length > 0 && (
            <div aria-hidden="true" className="relative hidden h-full min-h-[30rem] md:block">
              {shown.map((src, i) => (
                <div key={src} data-ph-card className={`deal absolute will-change-transform ${slots[i]}`} style={{ ["--i" as string]: i }}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border-[6px] border-white/95 shadow-[0_28px_50px_-18px_rgb(10_18_48/0.65)]">
                    <Image src={src} alt="" fill sizes="(min-width: 768px) 22vw, 1px" priority={i === 0} className="object-cover" />
                  </div>
                </div>
              ))}
              <div data-ph-seal className="absolute bottom-[5%] left-[-4%] z-10 will-change-transform">
                <Seal className={`rise rise-3 size-28 ${tone.seal}`} />
              </div>
            </div>
          )}
        </div>

        {photo && (
          <div aria-hidden="true" className="serrated relative aspect-[16/10] overflow-hidden md:absolute md:inset-y-0 md:left-[54%] md:right-0 md:aspect-auto">
            <div data-ph-photo className="absolute inset-x-0 -top-[8%] bottom-0">
              <Image src={photo} alt="" fill sizes="(min-width: 768px) 46vw, 100vw" priority className="object-cover" />
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}
