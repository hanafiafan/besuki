import Reveal from "@/components/ui/Reveal";
import ScrollStage from "@/components/ui/ScrollStage";

type Item = { title: string; text: string; tag?: string };

// Urutan bertahap: garis kemajuan terisi kontinu mengikuti guliran.
export default function Timeline({ items, tone = "light" }: { items: Item[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const dot = dark ? "bg-amber text-navy-deep" : "bg-navy-deep text-amber";
  const line = dark ? "bg-white/40" : "bg-navy-deep/30";

  return (
    <ScrollStage className="relative">
      <Reveal as="span" variant="line" aria-hidden="true" style={{ left: `${50 / items.length}%`, right: `${50 / items.length}%` }} className={`absolute top-8 hidden h-1 -translate-y-1/2 rounded-full lg:block ${line}`} />
      <span aria-hidden="true" className={`absolute bottom-8 left-8 top-8 w-0.5 -translate-x-1/2 overflow-hidden lg:hidden ${dark ? "bg-white/20" : "bg-navy-deep/15"}`}>
        <span className={`scrub-rail block size-full ${dark ? "bg-amber" : "bg-cobalt"}`} />
      </span>
      <ol className="relative grid gap-10 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-6" style={{ ["--n" as string]: items.length }}>
        {items.map((it, i) => (
          <Reveal as="li" key={it.title} delay={160 + i * 120} className="group grid grid-cols-[4rem_1fr] gap-5 lg:block lg:text-center">
            <span className={`display relative z-10 grid size-16 place-items-center rounded-full text-3xl shadow-[0_12px_24px_-10px_rgb(10_18_48/0.6)] transition-transform duration-500 ease-out-expo group-hover:-rotate-12 group-hover:scale-110 lg:mx-auto ${dot}`}>
              {i + 1}
            </span>
            <div className="scrub-y lg:mt-6" style={{ ["--sy" as string]: `${i % 2 === 0 ? -12 : 12}px` }}>
              {it.tag && <span className={`text-xs font-extrabold uppercase tracking-[0.14em] ${dark ? "text-amber" : "text-brick"}`}>{it.tag}</span>}
              <h3 className="display mt-1 text-2xl md:text-3xl">{it.title}</h3>
              <p className={`mt-2 leading-relaxed lg:mx-auto lg:max-w-[26ch] ${dark ? "text-white/80" : "text-navy-deep/75"}`}>{it.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </ScrollStage>
  );
}
