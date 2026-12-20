"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import { gallery } from "@/lib/data";

export default function Gallery() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const show = (n: number) => { setI(n); dlg.current?.showModal(); };
  const step = (d: number) => setI((x) => (x + d + gallery.length) % gallery.length);
  const btn = "grid size-12 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-amber";

  return (
    <GsapPageMotion>
      <ul data-g-stagger className="columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4">
        {gallery.map((g, n) => (
          <li key={g.src} data-g-item className="mb-4 break-inside-avoid will-change-transform md:mb-6">
            <TiltCard intensity={5} className="rounded-[1.5rem]">
              <button
                type="button"
                data-cursor="PERBESAR"
                onClick={() => show(n)}
                className="group relative block w-full overflow-hidden rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                <Image src={g.src} alt={g.alt} width={600} height={n % 3 === 0 ? 760 : 520} className="h-auto w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-navy-deep/85 to-transparent p-4 pt-10 text-left text-xs font-bold text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 sm:text-sm">{g.alt}</span>
              </button>
            </TiltCard>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} aria-label="Pratinjau foto" onClick={(e) => e.target === dlg.current && dlg.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} className="m-auto w-[min(92vw,64rem)] overflow-visible bg-transparent p-0 backdrop:bg-navy-deep/85">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy-deep">
          <Image src={gallery[i].src} alt={gallery[i].alt} fill sizes="64rem" className="object-contain" />
        </div>
        <p className="mt-4 text-center font-bold text-white">{gallery[i].alt}</p>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className={btn} aria-label="Foto sebelumnya" onClick={() => step(-1)}>←</button>
          <button type="button" className={btn} aria-label="Tutup" onClick={() => dlg.current?.close()}>✕</button>
          <button type="button" className={btn} aria-label="Foto berikutnya" onClick={() => step(1)}>→</button>
        </div>
      </dialog>
    </GsapPageMotion>
  );
}
