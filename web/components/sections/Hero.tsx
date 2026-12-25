"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import { Words } from "@/components/ui/Title";

gsap.registerPlugin(ScrollTrigger);

// Tiga kolom foto yang bergerak berlawanan arah, dipercepat oleh GSAP ScrollTrigger saat keluar.
const columns = [
  ["/img/generated/product-abon-sapi.jpg", "/img/generated/factory-hygienic.jpg", "/img/generated/csr-spices.jpg"],
  ["/img/generated/maklon-packaging.jpg", "/img/generated/packaging-lineup.jpg", "/img/generated/qc-team.jpg"],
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
      <Panel className="flex min-h-[min(100svh,58rem)] flex-col justify-end bg-cobalt text-white">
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
        <div className="absolute inset-0 bg-gradient-to-t from-cobalt via-cobalt/90 to-cobalt/10 md:hidden" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-cobalt)_56%,rgb(36_71_181/0.8)_68%,transparent_92%)] md:block lg:bg-[linear-gradient(90deg,var(--color-cobalt)_36%,rgb(36_71_181/0.85)_50%,transparent_70%)]" aria-hidden="true" />

        {/* Label miring maklon yang mengayun saat digulir */}
        <div aria-hidden="true" data-hero-tag className="deal absolute left-[50%] top-[17%] hidden will-change-transform xl:block" style={{ ["--i" as string]: 6 }}>
          <div className="float -rotate-[10deg] rounded-2xl bg-white px-6 py-5 text-navy shadow-[0_24px_40px_-14px_rgb(10_18_48/0.6)]">
            <span className="absolute left-1/2 top-2.5 size-2.5 -translate-x-1/2 rounded-full bg-cobalt" />
            <span className="display mt-2.5 block text-3xl">Terima<br />pesanan<br />maklon</span>
          </div>
        </div>

        <div data-hero-copy className="container-site relative z-10 pb-10 pt-32 will-change-transform md:pb-14 md:pt-40">
          <h1 className="display words text-[clamp(3.4rem,8.6vw,8.25rem)]">
            <span className="block"><Words text="Abon dari" /></span>{" "}
            <span className="block text-amber"><Words text="dapur Besuki." /></span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-md text-lg leading-relaxed text-white/90 md:text-xl">
            Produsen abon sapi dan abon ayam sejak 1984 di Ampel, Boyolali. Untuk merek kami sendiri, dan untuk merek Anda.
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3 md:mt-9">
            <PillButton href="/produk" variant="white">Lihat produk</PillButton>
            <PillButton href="/maklon" variant="amber">Layanan maklon</PillButton>
          </div>
        </div>
      </Panel>
    </div>
  );
}
