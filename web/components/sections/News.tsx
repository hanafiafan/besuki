"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import { ArrowIcon } from "@/components/ui/PillButton";
import TiltCard from "@/components/ui/TiltCard";
import { Words } from "@/components/ui/Title";
import { articles as news } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Pinned Horizontal Editorial Gallery:
// Di desktop, layar terkunci dan 6 kartu berita meluncur menyamping mulus saat digulir ke bawah.
export default function News() {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);

  const scrollManual = (d: number) => scroller.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  const btn = "grid size-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-amber";

  useEffect(() => {
    const el = root.current;
    const list = rail.current;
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
          end: () => `+=${Math.max(850, getDist())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const cur = Math.min(news.length - 1, Math.floor(self.progress * news.length));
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
      <Panel className="flex min-h-[100svh] flex-col justify-between bg-brown pb-10 pt-24 md:pb-14 md:pt-28">
        <div className="container-site flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-amber/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-amber-soft">
              Editorial &amp; Kegiatan
            </span>
            <h2 className="display words mt-3 text-[clamp(2.5rem,5.5vw,4.75rem)] text-white">
              <Words text="Kabar dari Besuki" accent={2} accentClass="text-amber-soft" />
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <div className="hidden items-center gap-3 lg:flex">
              <span className="display text-2xl text-white">0{idx + 1} / 0{news.length}</span>
              <span className="h-1.5 w-32 overflow-hidden rounded-full bg-white/20">
                <span ref={bar} className="block size-full origin-left rounded-full bg-amber" style={{ transform: "scaleX(0.16)" }} />
              </span>
            </div>
            <div className="flex gap-2 lg:hidden">
              <button type="button" aria-label="Berita sebelumnya" onClick={() => scrollManual(-1)} className={btn}><ArrowIcon className="size-5 rotate-180" /></button>
              <button type="button" aria-label="Berita berikutnya" onClick={() => scrollManual(1)} className={btn}><ArrowIcon className="size-5" /></button>
            </div>
            <Link href="/berita" className="rounded-full border border-white/30 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-amber hover:text-navy-deep">
              Semua berita &rarr;
            </Link>
          </div>
        </div>

        <div ref={scroller} className="my-auto snap-x snap-mandatory overflow-x-auto px-5 py-6 [scrollbar-width:none] sm:px-8 lg:overflow-hidden lg:px-12">
          <ul ref={rail} className="flex w-max gap-5 will-change-transform lg:gap-7">
            {news.map((n, i) => (
              <li key={n.slug} className="w-[80vw] shrink-0 snap-center sm:w-[21rem] lg:w-[24rem]">
                <TiltCard intensity={5} className="h-full rounded-3xl">
                  <Link href={`/berita/${n.slug}`} data-cursor="BACA" className="group flex h-full flex-col rounded-3xl bg-cream p-4 shadow-[0_24px_44px_-24px_rgb(10_18_48/0.6)] transition-transform duration-300 hover:-translate-y-1.5 sm:p-5">
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl">
                      <Image src={n.img} alt={n.title} fill sizes="400px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                      <span className="display absolute left-3 top-3 rounded-full bg-navy-deep/85 px-3 py-1 text-sm text-amber">0{i + 1}</span>
                    </span>
                    <span className="mt-4 flex items-center gap-3">
                      <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{n.tag}</span>
                      <span className="text-xs font-semibold text-muted">{n.date}</span>
                    </span>
                    <span className="display mt-3 text-xl text-ink group-hover:text-cobalt sm:text-2xl">{n.title}</span>
                    <span className="mt-2 line-clamp-2 text-sm text-muted">{n.text}</span>
                    <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-extrabold uppercase tracking-wide text-cobalt">
                      Baca selengkapnya <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );
}
