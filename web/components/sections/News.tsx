"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Panel from "@/components/ui/Panel";
import { ArrowIcon } from "@/components/ui/PillButton";
import { articles as news } from "@/lib/data";

export default function News() {
  const rail = useRef<HTMLUListElement>(null);
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  const btn = "grid size-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-amber";

  return (
    <Panel className="bg-brown">
      <div className="grid gap-8 p-6 md:grid-cols-[20rem_1fr] md:p-12">
        <div className="flex flex-col justify-center">
          <svg viewBox="0 0 80 50" className="mb-4 w-16 text-amber-soft md:w-20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 44L4 24M38 40V8M66 44l8-20" />
          </svg>
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-white">
            Kabar dari <span className="text-amber-soft">Besuki</span>
          </h2>
          <div className="mt-6 flex gap-2">
            <button type="button" aria-label="Berita sebelumnya" onClick={() => scroll(-1)} className={btn}><ArrowIcon className="size-5 rotate-180" /></button>
            <button type="button" aria-label="Berita berikutnya" onClick={() => scroll(1)} className={btn}><ArrowIcon className="size-5" /></button>
          </div>
        </div>

        <ul ref={rail} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:gap-5">
          {news.slice(0, 5).map((n) => (
            <li key={n.slug} className="w-[17rem] shrink-0 snap-start sm:w-80">
              <Link href={`/berita/${n.slug}`} className="group flex h-full flex-col rounded-[1.75rem] bg-white p-4 transition-transform duration-300 hover:-translate-y-1.5 sm:rounded-[2rem]">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.25rem]">
                  <Image src={n.img} alt={n.title} fill sizes="320px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </span>
                <span className="mt-4 self-start rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{n.tag}</span>
                <span className="display mt-3 text-xl text-ink sm:text-2xl">{n.title}</span>
                <span className="mt-2 line-clamp-2 text-sm text-muted">{n.text}</span>
                <span className="mt-auto pt-4 text-xs font-extrabold uppercase tracking-wide text-cobalt underline underline-offset-4">Baca selengkapnya</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
