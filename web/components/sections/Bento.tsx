"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "@/components/ui/PillButton";
import TiltCard from "@/components/ui/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const circle = "grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1 sm:size-12";

// Portal Zoom-Through di kiri + Counter-Parallax bertingkat di kanan.
export default function Bento() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-bento-portal]",
        { clipPath: "inset(14% 12% 14% 12% round 3rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2rem)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "center 45%", scrub: 0.9 },
        }
      );

      gsap.fromTo(
        "[data-bento-img]",
        { scale: 1.32 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.9 },
        }
      );

      gsap.fromTo(
        "[data-bento-tile='0']",
        { y: 110, rotate: 4, opacity: 0.2 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", end: "center 50%", scrub: 0.9 },
        }
      );

      gsap.fromTo(
        "[data-bento-tile='1']",
        { y: 160, rotate: -4, opacity: 0.2 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 75%", end: "center 35%", scrub: 0.9 },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="overflow-hidden bg-cream py-10 md:py-14">
      <div className="container-site grid gap-5 md:grid-cols-2 md:gap-7">
        <div data-bento-portal className="flex will-change-[clip-path]">
          <TiltCard intensity={4} className="flex flex-1 rounded-3xl">
            <Link href="/produk" data-cursor="LIHAT" className="group relative min-h-[24rem] flex-1 overflow-hidden rounded-3xl md:min-h-[36rem]">
              <Image data-bento-img src="/img/generated/product-abon-sapi.jpg" alt="Abon sapi serat panjang Besuki" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover will-change-transform" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-navy-deep/90 via-navy-deep/40 to-transparent p-6 pt-24 text-white md:p-9 md:pt-28">
                <span>
                  <span className="mb-2 inline-block rounded-full bg-amber px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-deep">Katalog Resmi</span>
                  <span className="display block text-3xl sm:text-4xl md:text-5xl">Lihat semua produk</span>
                </span>
                <span className={circle}><ArrowIcon /></span>
              </span>
            </Link>
          </TiltCard>
        </div>

        <div className="flex flex-col gap-5 md:gap-8">
          <div data-bento-tile="0" className="flex flex-1 flex-col will-change-transform">
            <TiltCard className="flex flex-1 flex-col rounded-[2rem]">
              <Link href="/tentang" className="group flex flex-1 flex-col overflow-hidden rounded-[2rem] bg-mist">
                <span className="relative block min-h-52 flex-1 overflow-hidden sm:min-h-60">
                  <Image src="/img/generated/factory-hygienic.jpg" alt="Cerita & Tata Kelola" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </span>
                <span className="flex items-center justify-between px-6 py-4 md:px-8">
                  <span className="display text-2xl sm:text-3xl">Cerita &amp; Tata Kelola</span>
                  <span className={`${circle} border border-ink/10`}><ArrowIcon /></span>
                </span>
              </Link>
            </TiltCard>
          </div>

          <div data-bento-tile="1" className="flex flex-1 flex-col will-change-transform">
            <TiltCard className="flex flex-1 flex-col rounded-[2rem]">
              <Link href="/karier" className="group flex flex-1 flex-col overflow-hidden rounded-[2rem] bg-mist">
                <span className="relative block min-h-52 flex-1 overflow-hidden sm:min-h-60">
                  <Image src="/img/generated/qc-team.jpg" alt="Karier di Besuki" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </span>
                <span className="flex items-center justify-between px-6 py-4 md:px-8">
                  <span className="display text-2xl sm:text-3xl">Karier di Besuki</span>
                  <span className={`${circle} border border-ink/10`}><ArrowIcon /></span>
                </span>
              </Link>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
