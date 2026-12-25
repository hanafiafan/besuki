"use client";

import Image from "next/image";
import { stages } from "@/lib/data";
import { useActiveStep } from "@/lib/useActiveStep";

// Judul di data memuat suhu dan waktunya; di sini keduanya tampil sebagai angka besar.
const steps = stages.map((s) => {
  const m = s.title.match(/^(.*?) \((.+) · (.+)\)$/);
  return { ...s, name: m ? m[1] : s.title, time: m?.[2], temp: m?.[3], ccp: "badge" in s ? s.badge : undefined };
});

// Foto menetap di kiri dan berganti mengikuti tahap yang sedang dibaca di kanan. Di ponsel foto menyertai tiap tahap.
export default function ProcessStage() {
  const { root, active } = useActiveStep<HTMLElement>();
  return (
    <section ref={root} className="relative bg-cobalt text-white">
      <div className="lg:grid lg:grid-cols-2">
        <div aria-hidden="true" className="hidden lg:block">
          <div className="sticky top-0 h-[100svh] overflow-hidden bg-navy-deep">
            {steps.map((s, i) => (
              <div key={s.name} className="absolute inset-0 transition-[clip-path] duration-1000 ease-out-expo" style={{ clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}>
                <Image src={s.img} alt="" fill sizes="50vw" className={`object-cover transition-transform duration-[1.4s] ease-out-expo ${i === active ? "scale-100" : "scale-110"}`} />
              </div>
            ))}
            <span className="display absolute bottom-0 left-0 grid h-52 w-44 overflow-hidden bg-amber text-center text-[11rem] leading-[13rem] text-navy-deep xl:h-60 xl:w-52 xl:text-[13rem] xl:leading-[15rem]">
              {steps.map((s, i) => (
                <span key={s.name} className="col-start-1 row-start-1 transition-transform duration-700 ease-out-expo" style={{ transform: `translateY(${(i - active) * 100}%)` }}>{i + 1}</span>
              ))}
            </span>
          </div>
        </div>
        <ol>
          {steps.map((s, i) => (
            <li key={s.name} data-step className="flex flex-col justify-center border-t border-white/25 px-5 py-12 first:border-t-0 sm:px-8 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-x-10 lg:min-h-[86svh] lg:px-16 xl:pl-24">
              <div className="relative mb-7 aspect-[16/10] md:mb-0 md:aspect-square overflow-hidden rounded-[1.5rem] lg:hidden">
                <Image src={s.img} alt={s.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span aria-hidden="true" className="display absolute bottom-0 left-0 bg-amber px-5 pb-1 pt-3 text-6xl text-navy-deep">{i + 1}</span>
              </div>
              <div>
              <h2 className="display text-[clamp(2.1rem,4vw,3.75rem)]">{s.name}</h2>
              {s.temp && (
                <div className="mt-6 max-w-lg border-y-[3px] border-amber py-4">
                  <p className="display flex flex-wrap items-baseline gap-x-8 text-[clamp(3rem,5vw,4.75rem)] leading-[0.9] text-amber"><span>{s.temp}</span> <span>{s.time}</span></p>
                  <p className="mt-2 font-bold">{s.ccp}, titik kendali kritis</p>
                </div>
              )}
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">{s.text}</p>
              <ul className="mt-5 max-w-lg space-y-2">{s.points.map((p) => <li key={p} className="flex gap-3 font-semibold"><span aria-hidden="true" className="mt-2.5 size-2 shrink-0 bg-amber" />{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
