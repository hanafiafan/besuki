"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import Seal from "@/components/ui/Seal";
import { Words } from "@/components/ui/Title";

gsap.registerPlugin(ScrollTrigger);

const bgs = {
  cobalt: { panel: "bg-cobalt text-white", seal: "text-navy-deep" },
  navy: { panel: "bg-navy text-white", seal: "text-cobalt" },
  brown: { panel: "bg-brown text-white", seal: "text-navy-deep" },
  amber: { panel: "bg-amber text-navy-deep", seal: "text-navy" },
};

const fans: Record<number, string[]> = {
  1: ["left-[22%] top-[16%] w-[52%] rotate-[-5deg]"],
  2: ["left-[6%] top-[24%] w-[44%] rotate-[-8deg]", "left-[44%] top-[16%] w-[44%] rotate-[6deg]"],
  3: ["left-[2%] top-[30%] w-[38%] rotate-[-10deg]", "left-[56%] top-[32%] w-[38%] rotate-[9deg]", "left-[28%] top-[18%] w-[40%] rotate-[-2deg]"],
};

// Panel judul halaman dalam dengan GSAP ScrollTrigger depth-exit & fanned photo spread.
export default function PageHero({
  title, lead, bg = "cobalt", images = [],
}: { title: string; lead?: string; bg?: keyof typeof bgs; images?: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const shown = [...new Set(images)].slice(0, 3);
  const slots = fans[shown.length] ?? [];
  const tone = bgs[bg];

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.85 },
      });
      tl.to("[data-ph-copy]", { y: 42, scale: 0.95, opacity: 0.6, ease: "none" }, 0)
        .to("[data-ph-seal]", { y: -70, rotate: 90, ease: "none" }, 0);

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
  }, []);

  return (
    <div ref={root}>
      <Panel className={tone.panel}>
        <div className={`container-site grid items-end md:min-h-[34rem] ${shown.length ? "min-h-[25rem] md:grid-cols-[1.15fr_1fr]" : "min-h-[22rem]"}`}>
        <div data-ph-copy className="relative z-10 pb-10 pt-32 will-change-transform md:pb-16 md:pr-8 md:pt-48">
          <h1 className="display words max-w-[13ch] text-[clamp(2.5rem,7vw,5.75rem)]"><Words text={title} /></h1>
          {lead && <p className="rise rise-3 mt-4 max-w-xl text-base leading-relaxed opacity-90 sm:text-lg md:mt-6 md:text-xl">{lead}</p>}
        </div>

        {shown.length > 0 && (
          <div aria-hidden="true" className="relative hidden h-full min-h-[30rem] md:block">
            {shown.map((src, i) => (
              <div key={src} data-ph-card className={`deal absolute will-change-transform ${slots[i]}`} style={{ ["--i" as string]: i }}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border-[6px] border-white/95 shadow-[0_28px_50px_-18px_rgb(10_18_48/0.65)]">
                  <Image src={src} alt="" fill sizes="22vw" priority={i === 0} className="object-cover" />
                </div>
              </div>
            ))}
            <div data-ph-seal className="absolute bottom-[5%] left-[-4%] z-10 will-change-transform">
              <Seal className={`rise rise-3 size-28 ${tone.seal}`} />
            </div>
          </div>
        )}
        </div>
      </Panel>
    </div>
  );
}
