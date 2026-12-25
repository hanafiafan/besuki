"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import Title from "@/components/ui/Title";
import { stages } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Ban berjalan dapur: satu-satunya bagian beranda yang mengunci guliran. Enam tahap lewat dari kanan ke kiri.
// Bila layar terlalu pendek, sempit, atau pengunjung memilih gerak dikurangi, jalurnya digulir manual seperti biasa.
export default function Kitchen() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const el = root.current;
    const list = track.current;
    const box = scroller.current;
    if (!el || !list || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      // Jangan kunci bagian yang lebih tinggi dari layar: bawahnya tidak akan pernah terlihat.
      if (el.offsetHeight > window.innerHeight + 4) return;
      box.style.overflowX = "hidden";
      box.scrollLeft = 0;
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
        box.style.overflowX = "";
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <Panel className="flex min-h-[100svh] flex-col justify-between bg-amber pb-8 pt-24 text-navy-deep">
        <div className="container-site flex flex-wrap items-end justify-between gap-6">
          <div>
            <Title size="xl" className="max-w-[16ch]">Semua dikerjakan di satu dapur</Title>
          </div>
          <div className="hidden flex-col items-end gap-2 lg:motion-safe:flex">
            <span className="display text-3xl text-navy-deep md:text-4xl">0{stepIdx + 1} / 0{stages.length}</span>
            <span className="hidden h-2 w-44 overflow-hidden rounded-full bg-navy-deep/20 lg:motion-safe:block">
              <span ref={bar} className="block size-full origin-left rounded-full bg-navy-deep" style={{ transform: "scaleX(0.16)" }} />
            </span>
          </div>
        </div>

        {/* Jalur horizontal 6 tahap produksi */}
        <div ref={scroller} role="region" aria-label="Enam tahap produksi" tabIndex={0} className="my-auto snap-x snap-proximity overflow-x-auto px-5 py-6 [scrollbar-color:var(--color-navy-deep)_transparent] [scrollbar-width:thin] sm:px-8 lg:px-12">
          <ol ref={track} className="flex w-max gap-5 will-change-transform lg:gap-7">
            {stages.map((s, i) => (
              <li key={s.title} className="w-[82vw] shrink-0 snap-center sm:w-[22rem] lg:w-[25rem]">
                <div className="h-full rounded-3xl">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-deep/15 bg-cream p-4 shadow-[0_24px_44px_-24px_rgb(10_18_48/0.45)] sm:p-5">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl [@media(max-height:860px)]:lg:aspect-[16/7]">
                      <Image src={s.img} alt={s.title} fill sizes="(min-width: 1024px) 28rem, 82vw" className="object-cover" />
                      <span className="display absolute left-3 top-3 grid size-12 place-items-center rounded-full bg-navy-deep text-2xl text-amber shadow-lg">
                        0{i + 1}
                      </span>
                      {"badge" in s && s.badge && (
                        <span className="absolute right-3 top-3 rounded-full bg-brick px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                          {s.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="display mt-5 text-2xl text-navy md:text-3xl">{s.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-muted">{s.text}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-navy/10 pt-3 text-sm text-navy/85 [@media(max-height:860px)]:lg:hidden">
                      {s.points.slice(0, 2).map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brick" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="container-site flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-navy-deep/85">
          <span>CCP adalah titik kendali kritis: tahap yang suhu dan waktunya dijaga paling ketat.</span>
          <Link href="/tentang/proses-produksi" className="underline underline-offset-4 hover:text-cobalt">
            Baca proses lengkapnya
          </Link>
        </div>
      </Panel>
    </div>
  );
}
