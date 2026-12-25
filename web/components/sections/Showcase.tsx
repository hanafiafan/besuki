"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Panel from "@/components/ui/Panel";
import PillButton, { ArrowIcon } from "@/components/ui/PillButton";
import { Words } from "@/components/ui/Title";
import { productList as products } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Posisi tiap foto menurut urutannya dari yang aktif: tengah, kanan, kiri.
const slot = [
  "z-20 left-1/2 w-[min(22rem,68vw)] -translate-x-1/2 rotate-0 scale-100 opacity-100",
  "z-10 left-[80%] w-[min(15rem,24vw)] -translate-x-1/2 translate-y-12 rotate-[10deg] scale-90 opacity-85 max-md:opacity-0",
  "z-10 left-[20%] w-[min(15rem,24vw)] -translate-x-1/2 translate-y-12 -rotate-[10deg] scale-90 opacity-85 max-md:opacity-0",
];

export default function Showcase() {
  const root = useRef<HTMLDivElement>(null);
  const bgWord = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const n = products.length;
  const step = (d: number) => setActive((a) => (a + d + n) % n);
  const cur = products[active];

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=135%",
        pin: true,
        scrub: 0.7,
        onUpdate: (self) => {
          const idx = Math.min(n - 1, Math.floor(self.progress * n));
          setActive((prev) => (prev === idx ? prev : idx));
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
          }
          if (bgWord.current) {
            gsap.set(bgWord.current, { xPercent: 8 - self.progress * 16 });
          }
        },
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, [n]);

  return (
    <div ref={root}>
      <Panel className="flex min-h-[42rem] flex-col justify-between bg-mist pb-44 pt-24 sm:pb-36 md:min-h-[100svh] md:pb-28 md:pt-28">
        <div className="container-site flex items-center justify-between">
          <span className="rounded-full bg-cobalt/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-cobalt">
            Panggung Produk · Gulir untuk mengganti
          </span>
          <div className="flex shrink-0 items-center gap-3">
            <span className="display whitespace-nowrap text-lg text-navy sm:text-xl">0{active + 1} / 0{n}</span>
            <span className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-navy/15 lg:block">
              <span ref={barRef} className="block size-full origin-left rounded-full bg-cobalt" style={{ transform: "scaleX(0.33)" }} />
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Produk Besuki"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          onPointerDown={(e) => { startX.current = e.clientX; }}
          onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 40) step(e.clientX < startX.current ? 1 : -1); startX.current = null; }}
          onPointerCancel={() => { startX.current = null; }}
          className="relative my-auto touch-pan-y select-none focus-visible:outline-offset-[-6px]"
        >
          {/* Nama produk aktif meluncur horizontal mengikuti guliran di belakang foto */}
          <p ref={bgWord} key={cur.slug} aria-hidden="true" className="display words pointer-events-none px-4 pt-2 text-center text-[clamp(2.75rem,11vw,10.5rem)] leading-[0.9] text-cobalt will-change-transform md:pt-4">
            <Words text={cur.name} />
          </p>
          <div className="relative mt-3 h-[17rem] sm:mt-0 sm:h-[21rem] md:-mt-[clamp(1.2rem,2.8vw,2.4rem)] md:h-[23rem]">
            {products.map((p, i) => (
              <div
                key={p.slug}
                aria-hidden={i !== active}
                data-cursor="PILIH"
                onClick={() => setActive(i)}
                className={`absolute top-0 aspect-square cursor-pointer overflow-hidden rounded-[2rem] shadow-[0_30px_50px_-20px_rgb(10_18_48/0.55)] transition-all duration-700 ease-out-expo ${slot[(i - active + n) % n]}`}
              >
                <Image src={p.img} alt={p.name} fill sizes="22rem" draggable={false} className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-4 bottom-4 z-30 mx-auto flex max-w-[62rem] flex-wrap items-center gap-x-5 gap-y-3 rounded-[2rem] bg-white p-3 pl-6 shadow-[0_18px_40px_-20px_rgb(10_18_48/0.35)] md:inset-x-8 md:bottom-8 md:flex-nowrap md:rounded-full md:pl-8">
          <div className="min-w-0 flex-1 basis-full md:basis-auto" aria-live="polite">
            <span className="display text-3xl text-brick">{cur.name}</span>
            <span className="mt-1 block text-muted md:ml-4 md:mt-0 md:inline">{cur.text}</span>
          </div>
          <PillButton href={`/produk/${cur.slug}`} variant="cobalt" className="max-md:ml-0">Lihat produk</PillButton>
          <div className="ml-auto flex items-center gap-2">
            <span className="mr-2 flex gap-1.5" aria-hidden="true">
              {products.map((p, i) => <span key={p.slug} className={`h-1.5 rounded-full transition-all duration-500 ease-out-expo ${i === active ? "w-6 bg-cobalt" : "w-1.5 bg-navy/20"}`} />)}
            </span>
            <button type="button" aria-label="Produk sebelumnya" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full bg-mist transition-colors hover:bg-amber-soft active:scale-95">
              <ArrowIcon className="size-5 rotate-180" />
            </button>
            <button type="button" aria-label="Produk berikutnya" onClick={() => step(1)} className="grid size-11 place-items-center rounded-full bg-mist transition-colors hover:bg-amber-soft active:scale-95">
              <ArrowIcon className="size-5" />
            </button>
          </div>
        </div>
      </Panel>
    </div>
  );
}
