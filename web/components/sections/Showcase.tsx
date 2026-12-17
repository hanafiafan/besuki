"use client";

import Image from "next/image";
import { useState } from "react";
import Panel from "@/components/ui/Panel";
import PillButton, { ArrowIcon } from "@/components/ui/PillButton";
import { products } from "@/lib/data";

// Posisi tiap foto menurut urutannya dari yang aktif: tengah, kanan, kiri.
const slot = [
  "z-20 left-1/2 w-[min(21rem,62vw)] -translate-x-1/2 rotate-0",
  "z-10 left-[78%] w-[min(14rem,24vw)] -translate-x-1/2 rotate-[9deg] opacity-90 max-md:hidden",
  "z-10 left-[22%] w-[min(14rem,24vw)] -translate-x-1/2 -rotate-[9deg] opacity-90 max-md:hidden",
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const n = products.length;
  const step = (d: number) => setActive((a) => (a + d + n) % n);
  const cur = products[active];

  return (
    <Panel className="min-h-[36rem] bg-mist md:min-h-[44rem]">
      <p aria-hidden="true" className="display pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-[clamp(5rem,16vw,15rem)] leading-[0.82] text-white">
        Serat panjang bumbu pas
      </p>
      <div className="relative h-[28rem] md:h-[34rem]">
        {products.map((p, i) => (
          <div
            key={p.name}
            className={`absolute top-14 aspect-square overflow-hidden rounded-[2rem] shadow-[0_30px_50px_-20px_rgb(10_18_48/0.55)] transition-all duration-700 ease-out-expo md:top-10 ${slot[(i - active + n) % n]}`}
          >
            <Image src={p.img} alt={p.name} fill sizes="22rem" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-4 bottom-4 z-30 mx-auto flex max-w-[62rem] flex-wrap items-center gap-x-5 gap-y-3 rounded-[2rem] bg-white p-3 pl-6 md:inset-x-8 md:bottom-8 md:flex-nowrap md:rounded-full md:pl-8">
        <div className="min-w-0 flex-1 basis-full md:basis-auto" aria-live="polite">
          <span className="display text-3xl text-brick">{cur.name}</span>
          <span className="mt-1 block text-muted md:ml-4 md:mt-0 md:inline">{cur.text}</span>
        </div>
        <PillButton href="/produk" variant="cobalt" className="max-md:ml-0">Lihat produk</PillButton>
        <div className="ml-auto flex gap-2">
          <button type="button" aria-label="Produk sebelumnya" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full bg-mist transition-colors hover:bg-amber-soft">
            <ArrowIcon className="size-5 rotate-180" />
          </button>
          <button type="button" aria-label="Produk berikutnya" onClick={() => step(1)} className="grid size-11 place-items-center rounded-full bg-mist transition-colors hover:bg-amber-soft">
            <ArrowIcon className="size-5" />
          </button>
        </div>
      </div>
    </Panel>
  );
}
