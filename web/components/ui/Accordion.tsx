"use client";

import { useId, useState } from "react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <ul className="divide-y divide-navy/15 border-y border-navy/15">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${uid}-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={`display text-2xl transition-colors duration-300 group-hover:text-cobalt md:text-3xl ${on ? "text-cobalt" : ""}`}>{it.q}</span>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full text-white transition-transform duration-500 ease-out-expo ${on ? "rotate-45 bg-brick" : "bg-navy"}`} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
            </h3>
            {/* inert: jawaban yang tertutup tidak ikut dibacakan pembaca layar. */}
            <div id={`${uid}-${i}`} inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden"><p className="max-w-[68ch] pb-6 pr-4 text-lg leading-relaxed text-muted md:pr-16">{it.a}</p></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
