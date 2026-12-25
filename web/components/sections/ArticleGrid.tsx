"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import type { articles } from "@/lib/data";

export default function ArticleGrid({ items }: { items: typeof articles }) {
  const tags = ["Semua", ...Array.from(new Set(items.map((a) => a.tag)))];
  const [active, setActive] = useState("Semua");

  if (!items.length) {
    return <p className="rounded-[2rem] bg-mist p-10 text-lg text-muted">Belum ada artikel di kategori ini.</p>;
  }

  const filtered = active === "Semua" ? items : items.filter((a) => a.tag === active);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <GsapPageMotion>
      <div className="space-y-8">
        {tags.length > 2 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
            {tags.map((tag) => {
              const on = active === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(tag)}
                  className={`rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-all ${
                    on ? "bg-cobalt text-white shadow-md" : "bg-mist text-ink hover:bg-amber hover:text-navy-deep"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        )}

        {featured && (
          <div data-g-portal className="will-change-[clip-path]">
            <TiltCard intensity={3} className="rounded-[2rem]">
              <Link
                href={`/berita/${featured.slug}`}
                data-cursor="BACA"
                className="group grid overflow-hidden rounded-[2rem] border border-navy/10 bg-mist transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-[1.15fr_1fr]"
              >
                <span className="relative block aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[20rem]">
                  <Image data-g-img src={featured.img} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </span>
                <span className="flex min-w-0 flex-col justify-center p-6 md:p-8 lg:p-10">
                  <span className="flex items-center gap-3">
                    <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{featured.tag}</span>
                    <span className="text-xs font-semibold text-muted">{featured.date}</span>
                  </span>
                  <span className="display mt-4 break-words text-2xl text-navy group-hover:text-cobalt sm:text-3xl lg:text-4xl">{featured.title}</span>
                  <span className="mt-3 text-sm leading-relaxed text-muted md:text-base">{featured.text}</span>
                  <span className="mt-6 text-xs font-extrabold uppercase tracking-wider text-cobalt">Baca selengkapnya &rarr;</span>
                </span>
              </Link>
            </TiltCard>
          </div>
        )}

        {rest.length > 0 && (
          <ul data-g-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <li key={a.slug} data-g-item className="will-change-transform">
                <TiltCard className="h-full rounded-[2rem]">
                  <Link href={`/berita/${a.slug}`} data-cursor="BACA" className="group flex h-full flex-col rounded-[2rem] border border-navy/10 bg-mist p-4 transition-transform duration-300 hover:-translate-y-1.5">
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                      <Image src={a.img} alt={a.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                    </span>
                    <span className="mt-4 flex items-center gap-2.5">
                      <span className="rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-navy-deep">{a.tag}</span>
                      <span className="text-xs text-muted">{a.date}</span>
                    </span>
                    <span className="display mt-3 text-2xl text-navy group-hover:text-cobalt">{a.title}</span>
                    <span className="mt-2 line-clamp-2 text-sm text-muted">{a.text}</span>
                  </Link>
                </TiltCard>
              </li>
            ))}
          </ul>
        )}
      </div>
    </GsapPageMotion>
  );
}
