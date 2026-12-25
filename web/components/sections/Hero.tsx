"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import { Words } from "@/components/ui/Title";
import { heroFacts } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Tiga kolom foto yang bergerak berlawanan arah, dipercepat oleh GSAP ScrollTrigger saat keluar.
const columns = [
  ["/img/generated/product-abon-sapi.jpg", "/img/generated/factory-hygienic.jpg", "/img/generated/csr-spices.jpg"],
  ["/img/generated/maklon-packaging.jpg", "/img/generated/abon-frying-fibers.jpg", "/img/generated/qc-team.jpg"],
  ["/img/generated/product-abon-ayam.jpg", "/img/generated/news-distribution.jpg", "/img/serat.jpg"],
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.9,
        },
      });

      tl.to("[data-hero-col='0']", { y: -130, ease: "none" }, 0)
        .to("[data-hero-col='1']", { y: 120, ease: "none" }, 0)
        .to("[data-hero-col='2']", { y: -160, ease: "none" }, 0)
        .to("[data-hero-tag]", { y: -120, rotate: -24, scale: 1.08, ease: "none" }, 0)
        .to("[data-hero-copy]", { y: 60, scale: 0.93, opacity: 0.3, ease: "none" }, 0);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <Panel className="flex min-h-[100svh] flex-col justify-end bg-cobalt text-white">
        <div aria-hidden="true" className="belt-wrap rise absolute -right-[30%] -top-[10%] flex h-[130%] w-[110%] -rotate-[12deg] gap-3 md:-right-[4%] md:w-[58%] md:gap-5">
          {columns.map((col, c) => (
            <div key={c} data-hero-col={c} className={`flex-1 overflow-hidden will-change-transform ${c === 1 ? "pt-16" : ""}`}>
              <div className={`belt flex flex-col gap-3 md:gap-5 ${c === 1 ? "belt-rev" : ""}`} style={{ ["--belt" as string]: `${34 + c * 8}s` }}>
                {[...col, ...col].map((src, i) => (
                  <div key={i} className="relative aspect-square shrink-0 overflow-hidden rounded-[1.25rem] shadow-[0_24px_40px_-16px_rgb(10_18_48/0.6)] md:rounded-[1.5rem]">
                    <Image src={src} alt="" fill sizes="(max-width: 768px) 36vw, 20vw" priority={i === 0} className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-cobalt via-cobalt/90 to-cobalt/15 md:hidden" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-cobalt)_42%,rgb(36_71_181/0.92)_58%,transparent_80%)] md:block lg:bg-[linear-gradient(90deg,var(--color-cobalt)_32%,rgb(36_71_181/0.86)_48%,transparent_68%)]" aria-hidden="true" />

        {/* Label miring maklon yang mengayun saat digulir */}
        <div aria-hidden="true" data-hero-tag className="deal absolute left-[47%] top-[20%] hidden will-change-transform lg:block" style={{ ["--i" as string]: 6 }}>
          <div className="float -rotate-[10deg] rounded-2xl bg-white px-6 py-5 text-navy shadow-[0_24px_40px_-14px_rgb(10_18_48/0.6)]">
            <span className="absolute left-1/2 top-2.5 size-2.5 -translate-x-1/2 rounded-full bg-cobalt" />
            <span className="display mt-2.5 block text-3xl">Terima<br />pesanan<br />maklon</span>
          </div>
        </div>

        <div data-hero-copy className="container-site relative z-10 pb-10 pt-32 will-change-transform md:pb-14 md:pt-40">
          <h1 className="display words max-w-[11ch] text-[clamp(2.65rem,6.4vw,5.5rem)]">
            <Words text="Abon dari dapur Besuki." accent={3} accentClass="text-amber" />
          </h1>
          <p className="rise rise-2 mt-5 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
            Produsen abon sapi dan abon ayam sejak 1984 di Ampel, Boyolali. Bersertifikat BPOM RI MD, Halal BPJPH, &amp; CPPOB — untuk merek kami maupun maklon (OEM &amp; White Label) Anda.
          </p>
          <dl className="rise rise-2 mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/25 pt-5 md:gap-8">
            {heroFacts.map((f) => (
              <div key={f.value}>
                <dt className="display text-2xl sm:text-3xl md:text-4xl">{f.value}</dt>
                <dd className="mt-1.5 text-[11px] font-bold uppercase leading-tight tracking-wide text-white/80 sm:text-xs md:text-sm">{f.label}</dd>
              </div>
            ))}
          </dl>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3 md:mt-9">
            <PillButton href="/produk" variant="white">Lihat produk</PillButton>
            <PillButton href="/maklon" variant="amber">Layanan maklon</PillButton>
          </div>
        </div>
      </Panel>
    </div>
  );
}
