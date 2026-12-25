"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Title from "@/components/ui/Title";
import { maklonStickers } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Ledakan radial stiker layanan maklon (desktop) + klaster pil kinetik rapi tanpa tumpang tindih (mobile).
export default function Maklon() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          end: "center 45%",
          scrub: 0.9,
        },
      });

      tl.from("[data-maklon-copy]", { x: -50, opacity: 0.2, ease: "power2.out" }, 0);

      const stickers = gsap.utils.toArray<HTMLElement>("[data-maklon-sticker]");
      stickers.forEach((st, i) => {
        const dx = (i % 2 === 0 ? 1 : -1) * (80 + i * 12);
        const dy = (i < 3 ? 70 : -70) + (i % 3) * 16;
        tl.from(
          st,
          {
            x: dx,
            y: dy,
            scale: 0.28,
            rotation: (i % 2 === 0 ? -1 : 1) * 28,
            opacity: 0,
            ease: "back.out(1.4)",
          },
          i * 0.04
        );
      });

      const mobileStickers = gsap.utils.toArray<HTMLElement>("[data-maklon-mob]");
      if (mobileStickers.length) {
        gsap.from(mobileStickers, {
          y: 36,
          scale: 0.75,
          opacity: 0,
          stagger: 0.06,
          duration: 0.55,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <Panel className="bg-cream py-12 md:py-16">
        <div className="container-site grid md:min-h-[34rem] md:grid-cols-2 md:gap-8">
          <div data-maklon-copy className="flex flex-col justify-center py-4 will-change-transform md:py-10">
            <Title size="xl" accent={3} className="text-navy">Bawa merek Anda. Kami yang memasak.</Title>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted md:mt-6 md:text-lg">
              Anda membawa nama dan pasarnya. Kami menyusun resepnya, membuat sampel sampai rasanya pas, lalu memproduksi dan mengemasnya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 md:mt-9">
              <PillButton href="/maklon" variant="cobalt">Lihat alur maklon</PillButton>
              <PillButton href="/maklon/penawaran" variant="outline">Minta penawaran</PillButton>
            </div>
          </div>

          {/* Tampilan mobile: klaster pil rapi & kinetik tanpa saling menimpa */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 px-6 pb-4 pt-2 md:hidden" aria-hidden="true">
            {maklonStickers.map((s, i) => (
              <span
                key={s.label}
                data-maklon-mob
                className={`display inline-block rounded-full px-5 py-2.5 text-lg shadow-md ${s.bg} ${i % 2 === 0 ? "-rotate-2" : "rotate-2"}`}
              >
                {s.label}
              </span>
            ))}
          </div>

          {/* Tampilan tablet/desktop: ledakan radial stiker penuh */}
          <div className="relative hidden min-h-[28rem] md:block" aria-hidden="true">
            {maklonStickers.map((s, i) => (
              <span key={s.label} data-maklon-sticker className={`absolute will-change-transform ${s.pos}`}>
                <span className={`float display block rounded-full px-6 py-3 text-xl shadow-[0_14px_24px_-10px_rgb(10_18_48/0.45)] transition-transform duration-300 hover:scale-110 lg:px-7 lg:py-3.5 lg:text-3xl ${s.bg}`} style={{ ["--fd" as string]: `${i * -0.5}s` }}>
                  {s.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
}
