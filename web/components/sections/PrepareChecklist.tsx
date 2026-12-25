"use client";

import { useState } from "react";
import { prepare } from "@/lib/data";

// Daftar yang bisa dicentang, supaya calon mitra tahu seberapa siap sebelum meminta penawaran.
export default function PrepareChecklist() {
  const [done, setDone] = useState<number[]>([]);
  const n = done.length;
  const left = prepare.length - n;
  return (
    <div className="mt-8 rounded-[2rem] bg-navy p-6 text-white md:p-8">
      <div className="flex items-end justify-between gap-6">
        <p className="display shrink-0 whitespace-nowrap text-6xl text-amber md:text-7xl"><span className="sr-only">Siap </span>{n}<span className="text-3xl text-white md:text-4xl"> / {prepare.length}</span></p>
        <p aria-live="polite" className="max-w-[24ch] text-right text-sm leading-snug text-white/85">
          {n === 0 ? "Centang yang sudah Anda punya." : left ? `${left} lagi. Yang belum ada bisa dibahas saat konsultasi.` : "Lengkap. Anda siap meminta penawaran."}
        </p>
      </div>
      <div aria-hidden="true" className="mt-4 h-2 overflow-hidden bg-white/20"><span className="block size-full origin-left bg-amber transition-transform duration-700 ease-out-expo" style={{ transform: `scaleX(${n / prepare.length})` }} /></div>
      <ul className="mt-4 divide-y divide-white/20">
        {prepare.map((p, i) => (
          <li key={p}>
            <label className="group flex cursor-pointer gap-4 py-4 leading-relaxed">
              <input type="checkbox" checked={done.includes(i)} onChange={(e) => setDone((d) => (e.target.checked ? [...d, i] : d.filter((x) => x !== i)))} className="peer sr-only" />
              <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center border-2 border-white/70 text-transparent transition-colors duration-300 group-hover:border-amber peer-checked:border-amber peer-checked:bg-amber peer-checked:text-navy-deep peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-amber">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
              </span>
              <span>{p}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
