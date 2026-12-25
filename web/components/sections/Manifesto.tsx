"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { burst } from "@/lib/shapes";

gsap.registerPlugin(ScrollTrigger);

const star = burst();

// Pinned Zoom-Portal ala Awwwards:
// Portal navy mengembang penuh layar saat digulir, judul membesar kinetik, dan 4 stiker sudut meluncur masuk.
export default function Manifesto() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: 0.9,
        },
      });

      tl.fromTo(
        "[data-mf-portal]",
        { clipPath: "inset(10% 14% 10% 14% round 3rem)" },
        { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "power2.inOut", duration: 0.6 },
        0
      )
        .fromTo(
          "[data-mf-title]",
          { scale: 0.76, opacity: 0.45 },
          { scale: 1.04, opacity: 1, ease: "power2.out", duration: 0.8 },
          0.05
        )
        .fromTo(
          "[data-mf-desc]",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out", duration: 0.5 },
          0.35
        )
        .fromTo("[data-mf-st='0']", { x: -240, y: -150, rotate: -35, scale: 0.5, opacity: 0 }, { x: 0, y: 0, rotate: -9, scale: 1, opacity: 1, ease: "power2.out", duration: 0.7 }, 0.15)
        .fromTo("[data-mf-st='1']", { x: -260, y: 160, rotate: 35, scale: 0.5, opacity: 0 }, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, ease: "power2.out", duration: 0.7 }, 0.22)
        .fromTo("[data-mf-st='2']", { x: 260, y: -150, rotate: -30, scale: 0.5, opacity: 0 }, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, ease: "power2.out", duration: 0.7 }, 0.2)
        .fromTo("[data-mf-st='3']", { x: 240, y: 160, rotate: 32, scale: 0.5, opacity: 0 }, { x: 0, y: 0, rotate: 10, scale: 1, opacity: 1, ease: "power2.out", duration: 0.7 }, 0.28);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "center 35%",
          scrub: 0.8,
        },
      });
      tl.fromTo(
        "[data-mf-portal]",
        { clipPath: "inset(6% 6% 6% 6% round 2rem)" },
        { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "none" },
        0
      ).fromTo("[data-mf-title]", { scale: 0.86, opacity: 0.5 }, { scale: 1, opacity: 1, ease: "none" }, 0);
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="bg-cream">
      <section
        data-mf-portal
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy px-6 py-24 text-center text-white will-change-[clip-path] md:px-14"
      >
        <div data-mf-st="0" aria-hidden="true" className="absolute left-[4%] top-[10%] hidden size-44 will-change-transform lg:block">
          <span className="float relative block size-full overflow-hidden rounded-2xl shadow-2xl">
            <Image src="/img/generated/heritage-braising.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>
        <div data-mf-st="1" aria-hidden="true" className="absolute bottom-[8%] left-[7%] hidden size-52 will-change-transform lg:block">
          <span className="float relative block size-full overflow-hidden bg-amber" style={{ clipPath: star, ["--fd" as string]: "-0.8s" }}>
            <Image src="/img/bumbu.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>
        <div data-mf-st="2" aria-hidden="true" className="absolute right-[7%] top-[8%] hidden size-48 will-change-transform lg:block">
          <span className="float relative block size-full overflow-hidden bg-amber" style={{ clipPath: star, ["--fd" as string]: "-1.4s" }}>
            <Image src="/img/bahan.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>
        <div data-mf-st="3" aria-hidden="true" className="absolute bottom-[10%] right-[4%] hidden h-48 w-40 will-change-transform lg:block">
          <span className="float relative block size-full overflow-hidden rounded-2xl shadow-2xl" style={{ ["--fd" as string]: "-2s" }}>
            <Image src="/img/generated/abon-frying-fibers.jpg" alt="" fill sizes="200px" className="object-cover" />
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="mb-6 inline-block rounded-full border border-amber/40 bg-amber/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-amber">
            Filosofi Dapur · Sejak 1984
          </span>
          <h2 data-mf-title className="display mx-auto max-w-[11ch] text-[clamp(3.2rem,8.4vw,6.8rem)] will-change-transform">
            Rebus <span className="text-amber">6 jam.</span> Suwir <span className="text-amber">searah serat.</span>
          </h2>
          <p data-mf-desc className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
            Cita rasa yang konsisten sejak 1984 tidak lahir secara instan. Daging direbus 6 jam di suhu 100°C bersama rempah, disuwir searah serat, digoreng 30 menit di suhu 140°C, lalu dipres dan diuji kadar airnya.
          </p>
        </div>
      </section>
    </div>
  );
}
