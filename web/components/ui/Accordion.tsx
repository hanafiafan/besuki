"use client";

import { useState } from "react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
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
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="display text-2xl md:text-3xl">{it.q}</span>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full bg-navy text-white transition-transform duration-500 ease-out-expo ${on ? "rotate-45 bg-brick" : ""}`} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <p className="overflow-hidden pr-16 text-lg leading-relaxed text-muted"><span className="block pb-6">{it.a}</span></p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
