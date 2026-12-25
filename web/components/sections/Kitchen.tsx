"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import TiltCard from "@/components/ui/TiltCard";
import Title from "@/components/ui/Title";
import { stages } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Pinned Horizontal Conveyor ala Awwwards:
// Saat scroll ke bawah di desktop, layar terkunci lalu 6 tahap SOP & CCP meluncur menyamping dari kanan ke kiri.
export default function Kitchen() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const el = root.current;
    const list = track.current;
    if (!el || !list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const getDist = () => Math.max(0, list.scrollWidth - window.innerWidth + 160);

      const tween = gsap.to(list, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${Math.max(900, getDist())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(stages.length - 1, Math.floor(self.progress * stages.length));
            setStepIdx((prev) => (prev === idx ? prev : idx));
            if (bar.current) {
              bar.current.style.transform = `scaleX(${Math.max(0.05, self.progress)})`;
            }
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
      <Panel className="flex min-h-[100svh] flex-col justify-between bg-amber pb-10 pt-24 text-navy-deep md:pb-12 md:pt-28">
        <div className="container-site flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-navy-deep px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-amber">
              SOP &amp; 2 Titik CCP · Lini Dapur Horizontal
            </span>
            <Title size="xl" className="mt-3 max-w-[16ch]">Semua dikerjakan di satu dapur</Title>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="display text-3xl text-navy-deep md:text-4xl">0{stepIdx + 1} / 0{stages.length}</span>
            <span className="hidden h-2 w-44 overflow-hidden rounded-full bg-navy-deep/20 lg:block">
              <span ref={bar} className="block size-full origin-left rounded-full bg-navy-deep" style={{ transform: "scaleX(0.16)" }} />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-navy-deep/75">
              Gulir ke bawah untuk menyusuri 6 tahap &rarr;
            </span>
          </div>
        </div>

        {/* Jalur horizontal 6 tahap produksi */}
        <div className="my-auto snap-x snap-mandatory overflow-x-auto px-5 py-6 [scrollbar-width:none] sm:px-8 lg:overflow-hidden lg:px-12">
          <ol ref={track} className="flex w-max gap-5 will-change-transform lg:gap-7">
            {stages.map((s, i) => (
              <li key={s.title} className="w-[82vw] shrink-0 snap-center sm:w-[22rem] lg:w-[25rem]">
                <TiltCard intensity={5} className="h-full rounded-3xl">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-deep/15 bg-cream p-4 shadow-[0_24px_44px_-24px_rgb(10_18_48/0.45)] sm:p-5">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <Image src={s.img} alt={s.title} fill sizes="(min-width: 1024px) 28rem, 82vw" className="object-cover" />
                      <span className="display absolute left-3 top-3 grid size-12 place-items-center rounded-full bg-navy-deep text-2xl text-amber shadow-lg">
                        0{i + 1}
                      </span>
                      {"badge" in s && s.badge && (
                        <span className="absolute right-3 top-3 rounded-full bg-brick px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                          {s.badge} · CCP
                        </span>
                      )}
                    </div>
                    <h3 className="display mt-5 text-2xl text-navy md:text-3xl">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">{s.text}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-navy/10 pt-3 text-xs font-bold text-navy/85">
                      {s.points.slice(0, 2).map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brick" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </li>
            ))}
          </ol>
        </div>

        <div className="container-site flex flex-wrap items-center justify-between gap-3 pb-12 text-xs font-bold text-navy-deep/80 sm:pb-8 sm:pr-56 sm:text-sm">
          <span>Standar CPPOB · Perebusan 100°C (6 jam) &amp; Penggorengan 140°C (30 menit)</span>
          <Link href="/tentang/proses-produksi" className="underline underline-offset-4 hover:text-cobalt">
            Lihat detail SOP lengkap &rarr;
          </Link>
        </div>
      </Panel>
    </div>
  );
}
