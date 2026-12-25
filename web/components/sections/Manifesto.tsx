"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { burst } from "@/lib/shapes";

gsap.registerPlugin(ScrollTrigger);

const star = burst();

// Portal navy mengembang mengikuti guliran dan foto bahan meluncur ke sudut, tanpa mengunci halaman.
export default function Manifesto() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const scrub = { trigger: el, start: "top 85%", end: "center 55%", scrub: 0.6 };
      gsap.fromTo(
        "[data-mf-portal]",
        { clipPath: "inset(8% 12% 8% 12% round 3rem)" },
        { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none", scrollTrigger: scrub }
      );
      gsap.fromTo("[data-mf-title]", { scale: 0.8 }, { scale: 1, ease: "none", scrollTrigger: scrub });
      gsap.utils.toArray<HTMLElement>("[data-mf-st]").forEach((st, i) => {
        gsap.from(st, { x: i < 2 ? -160 : 160, y: i % 2 ? 120 : -120, rotate: i % 2 ? 30 : -30, scale: 0.6, ease: "none", scrollTrigger: scrub });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-cream">
      <section
        data-mf-portal
        className="relative flex min-h-[min(100svh,56rem)] items-center justify-center overflow-hidden bg-navy px-6 py-24 text-center text-white will-change-[clip-path] md:px-14"
      >
        <div data-mf-st="0" aria-hidden="true" className="absolute left-[4%] top-[10%] hidden size-44 will-change-transform md:block">
          <span className="float relative block size-full overflow-hidden rounded-2xl shadow-2xl">
            <Image src="/img/generated/heritage-braising.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>
        <div data-mf-st="1" aria-hidden="true" className="absolute bottom-[8%] left-[7%] hidden size-52 will-change-transform md:block">
          <span className="float relative block size-full overflow-hidden bg-amber" style={{ clipPath: star, ["--fd" as string]: "-0.8s" }}>
            <Image src="/img/bumbu.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>
        <div data-mf-st="2" aria-hidden="true" className="absolute right-[7%] top-[8%] hidden size-48 will-change-transform md:block">
          <span className="float relative block size-full overflow-hidden bg-amber" style={{ clipPath: star, ["--fd" as string]: "-1.4s" }}>
            <Image src="/img/bahan.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>
        <div data-mf-st="3" aria-hidden="true" className="absolute bottom-[10%] right-[4%] hidden h-48 w-40 will-change-transform md:block">
          <span className="float relative block size-full overflow-hidden rounded-2xl shadow-2xl" style={{ ["--fd" as string]: "-2s" }}>
            <Image src="/img/generated/abon-frying-fibers.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <h2 data-mf-title className="display mx-auto text-[clamp(3.4rem,10.5vw,9rem)] will-change-transform">
            <span className="block">Rebus 6 jam.</span> <span className="block text-amber">Suwir searah serat.</span>
          </h2>
          <p data-mf-desc className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            Serat panjang tidak bisa diburu-buru. Daging dimasak bersama daun salam, lengkuas, dan sereh sampai empuk merata, baru disuwir mengikuti seratnya, bukan dicincang.
          </p>
        </div>
      </section>
    </div>
  );
}
