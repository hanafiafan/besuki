"use client";

import Title from "@/components/ui/Title";
import { milestones } from "@/lib/data";
import { useActiveStep } from "@/lib/useActiveStep";

// Tahun raksasa menetap di kiri dan berganti saat ceritanya lewat di kanan. Di ponsel tiap cerita membawa tahunnya sendiri.
export default function Milestones() {
  const { root, active } = useActiveStep<HTMLElement>();
  return (
    <section ref={root} className="relative bg-mist py-14 md:py-20">
      <div className="container-site">
        <Title size="xl" className="max-w-[16ch] text-navy">Tonggak perjalanan Besuki</Title>
        <div className="mt-10 grid gap-x-16 lg:grid-cols-[1.1fr_1fr]">
          <div aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-[36vh] h-64">
              {milestones.map((m, i) => (
                <span key={m.year} className={`display absolute inset-x-0 top-0 leading-[0.86] text-cobalt transition-all duration-700 ease-out-expo ${m.year.length > 4 ? "text-[clamp(5rem,8.4vw,8rem)]" : "text-[clamp(9rem,18vw,17rem)]"} ${i === active ? "opacity-100" : i < active ? "-translate-y-16 opacity-0" : "translate-y-16 opacity-0"}`}>{m.year}</span>
              ))}
            </div>
          </div>
          <ol>
            {milestones.map((m, i) => (
              <li key={m.title} data-step className="flex flex-col justify-center border-t-2 border-navy py-8 first:border-t-0 lg:min-h-[46vh] lg:border-navy/20 lg:py-10">
                <p className="display text-5xl text-cobalt lg:sr-only">{m.year}</p>
                <h3 className={`display mt-3 text-3xl transition-colors duration-500 md:text-4xl lg:mt-0 ${i === active ? "text-navy" : "text-navy lg:text-navy/80"}`}>{m.title}</h3>
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted md:text-lg">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
