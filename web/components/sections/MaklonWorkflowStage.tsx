"use client";

import { useEffect, useRef } from "react";
import PillButton from "@/components/ui/PillButton";
import Title from "@/components/ui/Title";
import { stepDetails } from "@/lib/data";

const ROLLERS = 26;

// Delapan kardus lewat di atas rol berjalan selama bagian ini digulir. Panggung memakai position: sticky, bukan pin.
// Layar kecil, layar pendek, atau gerak dikurangi: daftar biasa yang terbaca sekaligus.
export default function MaklonWorkflowStage() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    const list = track.current;
    if (!el || !list) return;
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!mq.matches) { list.style.transform = ""; return; }
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      // Kardus pertama mulai segaris judul, kardus terakhir berhenti segaris tepi kanan yang sama.
      const first = list.firstElementChild as HTMLElement;
      const end = list.lastElementChild as HTMLElement;
      const gutter = Math.max(48, (window.innerWidth - 1400) / 2 + 48);
      const x = p * (end.offsetLeft + end.offsetWidth - first.offsetLeft + gutter * 2 - document.documentElement.clientWidth);
      list.style.transform = `translate3d(${-x}px,0,0)`;
      el.style.setProperty("--roll", `${-x * 1.6}deg`);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);

  return (
    <section ref={root} className="relative bg-amber text-navy-deep stage:h-[calc(100svh+170rem)]">
      <div className="py-16 stage:sticky stage:top-0 stage:flex stage:h-[100svh] stage:flex-col stage:overflow-hidden stage:pb-0 stage:pt-[clamp(6rem,14svh,7rem)]">
        <div className="container-site flex flex-wrap items-end justify-between gap-6">
          <Title size="xl" className="max-w-[24ch]">Delapan tahap sampai ke gudang Anda</Title>
          <PillButton href="/maklon/alur-kerja" variant="white">Rincian tiap tahap</PillButton>
        </div>
        <ol ref={track} className="mx-auto mt-10 grid w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 gap-5 sm:grid-cols-2 lg:grid-cols-4 stage:mx-0 stage:mt-auto stage:flex stage:w-max stage:max-w-none stage:items-end stage:gap-10 stage:px-[max(3rem,calc((100vw-1400px)/2+3rem))] stage:will-change-transform">
          {stepDetails.map((s, i) => (
            <li key={s.code} className={`relative flex flex-col border-[3px] border-navy-deep bg-cream p-6 pt-14 stage:w-[25rem] stage:shrink-0 stage:border-b-0 stage:p-[clamp(1.25rem,3.5svh,2rem)] stage:pt-[clamp(1.5rem,6svh,4rem)] ${["stage:min-h-[45svh]", "stage:min-h-[51svh]", "stage:min-h-[48svh]"][i % 3]}`}>
              {/* Pita segel di atas kardus */}
              <span aria-hidden="true" className={`absolute left-1/2 top-0 h-10 w-16 -translate-x-1/2 ${["bg-brick", "bg-cobalt"][i % 2]}`} />
              <span aria-hidden="true" className="display text-7xl stage:text-[clamp(5rem,16svh,9rem)]">{i + 1}</span>
              <h3 className="display mt-3 text-2xl md:text-3xl stage:mt-auto stage:text-[clamp(1.75rem,4.4svh,2.25rem)]">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-navy-deep/85 stage:text-lg">{s.we}</p>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="hidden h-[clamp(4rem,10.5svh,6rem)] shrink-0 items-center justify-between overflow-hidden border-t-[10px] border-navy-deep bg-navy px-3 stage:flex">
          {Array.from({ length: ROLLERS }, (_, i) => (
            <span key={i} className="grid size-11 shrink-0 place-items-center rounded-full bg-amber" style={{ transform: "rotate(var(--roll, 0deg))" }}>
              <span className="h-1.5 w-full bg-navy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
