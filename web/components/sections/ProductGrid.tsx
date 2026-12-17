"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/PillButton";
import { productList } from "@/lib/data";

const groups = ["Semua", ...Array.from(new Set(productList.map((p) => p.group)))];

export default function ProductGrid() {
  const [group, setGroup] = useState("Semua");
  const shown = productList.filter((p) => group === "Semua" || p.group === group);

  return (
    <div>
      <div role="group" aria-label="Filter produk" className="flex flex-wrap gap-3">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
            className={`rounded-full px-6 py-2.5 text-sm font-extrabold uppercase tracking-wide transition-all duration-300 ${group === g ? "bg-cobalt text-white" : "bg-mist text-ink hover:bg-amber-soft"}`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* key = filter: daftar dimuat ulang sehingga kartu masuk bergantian. */}
      <ul key={group} className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
        {shown.map((p, i) => (
          <li key={p.slug} className="rise" style={{ animationDelay: `${i * 90}ms` }}>
            <Link href={`/produk/${p.slug}`} className="group block rounded-[2rem] bg-mist p-4 transition-transform duration-300 hover:-translate-y-1.5">
              <span className="relative block aspect-square overflow-hidden rounded-[1.5rem]">
                <Image src={p.img} alt={p.name} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
              </span>
              <span className="flex items-center justify-between gap-4 px-3 pb-3 pt-5">
                <span>
                  <span className="display block text-3xl">{p.name}</span>
                  <span className="mt-2 block text-muted">{p.text}</span>
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cobalt text-white transition-transform duration-300 group-hover:translate-x-1"><ArrowIcon /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
