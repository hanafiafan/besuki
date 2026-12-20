"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import TiltCard from "@/components/ui/TiltCard";
import Title from "@/components/ui/Title";
import { stepDetails } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Pinned Horizontal 8-Stage Maklon Deck untuk halaman /maklon (desktop) + swipe snap (mobile).
export default function MaklonWorkflowStage() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = root.current;
    const list = track.current;
    if (!el || !list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const getDist = () => Math.max(0, list.scrollWidth - window.innerWidth + 140);

      const tween = gsap.to(list, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${Math.max(1000, getDist())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const cur = Math.min(stepDetails.length - 1, Math.floor(self.progress * stepDetails.length));
            setIdx((prev) => (prev === cur ? prev : cur));
            if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <Panel className="flex flex-col justify-between bg-amber pb-12 pt-24 text-navy-deep lg:min-h-[100svh] lg:pb-14 lg:pt-28">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6 px-6 md:px-14">
          <div>
            <span className="inline-block rounded-full bg-navy-deep px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber">
              8 Tahap Terstruktur · Horizontal Track
            </span>
            <Title size="xl" className="mt-3">Alur kerja sama</Title>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="hidden items-center gap-3 lg:flex">
              <span className="display text-3xl text-navy-deep">0{idx + 1} / 0{stepDetails.length}</span>
              <span className="h-2 w-36 overflow-hidden rounded-full bg-navy-deep/20">
                <span ref={bar} className="block size-full origin-left rounded-full bg-navy-deep" style={{ transform: "scaleX(0.125)" }} />
              </span>
            </div>
            <PillButton href="/maklon/alur-kerja" variant="white">Rincian tiap tahap</PillButton>
          </div>
        </div>

        <div className="my-auto snap-x snap-mandatory overflow-x-auto px-6 py-8 [scrollbar-width:none] lg:overflow-hidden lg:px-14">
          <ol ref={track} className="flex w-max gap-5 will-change-transform lg:gap-7">
            {stepDetails.map((s, i) => (
              <li key={s.code} className="w-[82vw] shrink-0 snap-center sm:w-[22rem] lg:w-[24rem]">
                <TiltCard className="h-full rounded-[1.75rem]">
                  <article className="flex h-full flex-col justify-between rounded-[1.75rem] bg-white/95 p-6 shadow-[0_20px_38px_-22px_rgb(10_18_48/0.45)] md:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="display grid size-12 place-items-center rounded-full bg-navy-deep text-xl text-amber">0{i + 1}</span>
                        <span className="rounded-full bg-brick/10 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-brick">{s.code}</span>
                      </div>
                      <h3 className="display mt-5 text-2xl text-navy md:text-3xl">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{s.we}</p>
                    </div>
                    <div className="mt-5 border-t border-navy/10 pt-3">
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cobalt">Peran Mitra</span>
                      <p className="mt-1 text-xs leading-relaxed text-navy/80">{s.you}</p>
                    </div>
                  </article>
                </TiltCard>
              </li>
            ))}
          </ol>
        </div>

        <p className="mx-auto w-full max-w-[1400px] px-6 text-xs font-extrabold uppercase tracking-wider text-navy-deep/75 md:px-14">
          <span className="hidden lg:inline">Gulir ke bawah untuk menyusuri 8 tahap kemitraan maklon &rarr;</span>
          <span className="lg:hidden">Geser ke samping untuk melihat 8 tahap kemitraan &rarr;</span>
        </p>
      </Panel>
    </div>
  );
}
