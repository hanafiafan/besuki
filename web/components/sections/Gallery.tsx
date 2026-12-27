"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Reveal from "@/components/ui/Reveal";
import { gallery as defaultGallery } from "@/lib/data";

// Mosaik tanpa lubang: 11 foto mengisi 5 baris x 4 kolom (di ponsel 2 kolom). Bila jumlah foto berubah, sesuaikan daftar ini.
const span: Record<number, string> = { 0: "col-span-2 row-span-2", 3: "col-span-2", 6: "col-span-2 row-span-2", 7: "col-span-2", 8: "col-span-2" };

export default function Gallery({ items = defaultGallery }: { items?: { src: string; alt: string }[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const safeIndex = Math.min(i, Math.max(0, items.length - 1));
  const show = (n: number) => { setI(n); dlg.current?.showModal(); };
  const step = (d: number) => setI((x) => (x + d + items.length) % items.length);
  const btn = "grid size-12 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-amber";

  if (items.length === 0) return null;

  return (
    <GsapPageMotion>
      <ul className="grid auto-rows-[42vw] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4 md:gap-4 xl:auto-rows-[18rem]">
        {items.map((g, n) => (
          <Reveal as="li" key={g.src + n} variant="unwrap" delay={(n % 4) * 90} className={span[n] ?? ""}>
              <button
                type="button"
               
                aria-label={`Perbesar foto: ${g.alt}`}
                onClick={() => show(n)}
                className="group relative block size-full overflow-hidden rounded-[1.25rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                <Image priority={n === 0} src={g.src} alt="" fill sizes={span[n]?.includes("col") ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-navy-deep/85 to-transparent p-4 pt-10 text-left text-xs font-bold text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 sm:text-sm">{g.alt}</span>
              </button>
          </Reveal>
        ))}
      </ul>

      <dialog ref={dlg} aria-label="Pratinjau foto" onClick={(e) => e.target === dlg.current && dlg.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} className="m-auto w-[min(92vw,64rem)] overflow-visible bg-transparent p-0 backdrop:bg-navy-deep/85">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy-deep">
          <Image src={items[safeIndex].src} alt={items[safeIndex].alt} fill sizes="64rem" className="object-contain" />
        </div>
        <p className="mt-4 text-center font-bold text-white">{items[safeIndex].alt}</p>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className={btn} aria-label="Foto sebelumnya" onClick={() => step(-1)}>←</button>
          <button type="button" className={btn} aria-label="Tutup" onClick={() => dlg.current?.close()}>✕</button>
          <button type="button" className={btn} aria-label="Foto berikutnya" onClick={() => step(1)}>→</button>
        </div>
      </dialog>
    </GsapPageMotion>
  );
}
