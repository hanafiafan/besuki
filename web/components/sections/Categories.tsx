"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon } from "@/components/ui/PillButton";
import TiltCard from "@/components/ui/TiltCard";
import { categories } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Categories() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-cat-item]");
      items.forEach((item, i) => {
        const fromX = i < 2 ? -90 - i * 25 : 90 + (i - 2) * 25;
        const fromRot = i < 2 ? -6 : 6;
        gsap.fromTo(
          item,
          { x: fromX, rotate: fromRot, opacity: 0.2, scale: 0.9 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 45%",
              scrub: 0.8,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="overflow-hidden bg-cream py-6 md:py-8">
      <ul className="container-site grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
        {categories.map((c) => (
          <li key={c.label} data-cat-item className="will-change-transform">
            <TiltCard className="rounded-2xl">
              <Link href={c.href} className="group flex items-center gap-3 rounded-2xl bg-mist p-2.5 pr-3 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-soft sm:p-3 sm:pr-4 md:gap-5">
                <span className="relative size-11 shrink-0 overflow-hidden rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-12 group-hover:scale-110 md:size-16">
                  <Image src={c.img} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="display flex-1 text-lg leading-none sm:text-xl md:text-2xl">{c.label}</span>
                <ArrowIcon className="hidden size-5 shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
              </Link>
            </TiltCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
