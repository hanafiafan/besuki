import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import { maklonStickers } from "@/lib/data";

export default function Maklon() {
  return (
    <Panel className="bg-cream">
      <div className="grid min-h-[34rem] md:grid-cols-2">
        <Reveal variant="left" className="flex flex-col justify-center p-8 md:p-16">
          <h2 className="display text-[clamp(3rem,6.5vw,6rem)] text-navy">
            Bawa merek Anda. <span className="text-brick">Kami yang memasak.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Anda membawa nama dan pasarnya. Kami mengurus resep, produksi, dan kemasan.
          </p>
          <PillButton href="/maklon" variant="outline" className="mt-9 self-start">Lihat alur maklon</PillButton>
        </Reveal>

        <div className="relative min-h-[26rem]" aria-hidden="true">
          <svg viewBox="0 0 200 90" className="absolute -left-6 top-4 hidden w-44 text-brick md:block" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 80C30 30 90 8 170 20M148 6l24 14-20 18" />
          </svg>
          {/* Stiker jatuh satu per satu, lalu melayang pelan. */}
          {maklonStickers.map((s, i) => (
            <Reveal as="span" key={s.label} variant="drop" delay={i * 130} className={`absolute ${s.pos}`}>
              <span className={`float display block rounded-full px-7 py-3.5 text-2xl shadow-lg md:text-3xl ${s.bg}`} style={{ ["--fd" as string]: `${i * -0.5}s` }}>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </Panel>
  );
}
