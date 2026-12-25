"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Panel from "@/components/ui/Panel";
import PillButton, { ArrowIcon } from "@/components/ui/PillButton";
import { Words } from "@/components/ui/Title";
import { productList as products } from "@/lib/data";

// Dua produk: yang dipilih di depan, yang satunya menunggu di belakang kanannya.
const slot = [
  "z-20 left-1/2 w-[min(24rem,72vw)] -translate-x-1/2 md:left-[42%] md:-rotate-3 opacity-100",
  "z-10 left-[72%] w-[min(19rem,30vw)] -translate-x-1/2 translate-y-12 rotate-[9deg] max-md:opacity-0",
];

// Panggung produk: pengunjung yang memilih, halaman tidak pernah mengunci guliran.
export default function Showcase() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const n = products.length;
  const step = (d: number) => setActive((a) => (a + d + n) % n);
  const cur = products[active];
  const arrow = "grid size-12 place-items-center rounded-full bg-white text-navy transition-colors hover:bg-amber active:scale-95";

  return (
    <Panel className="bg-mist pb-14 pt-16 md:pb-20 md:pt-24">
      <h2 className="sr-only">Produk Besuki</h2>
      <div
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 40) step(e.clientX < startX.current ? 1 : -1); startX.current = null; }}
        onPointerCancel={() => { startX.current = null; }}
        className="relative touch-pan-y select-none"
      >
        <p key={cur.slug} aria-hidden="true" className="display words pointer-events-none px-4 text-center text-[clamp(3.6rem,14vw,12rem)] leading-[0.82] text-cobalt">
          <Words text={cur.name} />
        </p>
        <div className="relative mx-auto -mt-[clamp(0.35rem,2.4vw,2.6rem)] h-[min(24rem,72vw)] max-w-[1400px]">
          {products.map((p, i) => (
            <div
              key={p.slug}
              aria-hidden="true"
              onClick={() => setActive(i)}
              className={`absolute top-0 aspect-square overflow-hidden rounded-[2rem] shadow-[0_30px_50px_-20px_rgb(10_18_48/0.55)] transition-all duration-700 ease-out-expo ${i === active ? "" : "cursor-pointer"} ${slot[(i - active + n) % n]}`}
            >
              <Image src={p.img} alt="" fill sizes="(min-width: 768px) 24rem, 72vw" draggable={false} className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="container-site mt-10 grid items-center gap-x-10 gap-y-6 md:mt-14 lg:grid-cols-[auto_1fr_auto]">
        <div role="group" aria-label="Pilih produk" className="flex items-center gap-2">
          <button type="button" aria-label="Produk sebelumnya" onClick={() => step(-1)} className={arrow}><ArrowIcon className="size-5 rotate-180" /></button>
          <button type="button" aria-label="Produk berikutnya" onClick={() => step(1)} className={arrow}><ArrowIcon className="size-5" /></button>
        </div>
        <div aria-live="polite" className="max-w-[60ch]">
          <h3 className="display text-3xl text-brick">{cur.name}</h3>
          <p className="mt-1.5 text-base leading-relaxed text-muted md:text-lg">{cur.text}</p>
        </div>
        <PillButton href={`/produk/${cur.slug}`} variant="cobalt" className="justify-self-start">Lihat {cur.name}</PillButton>
      </div>
    </Panel>
  );
}
