import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import Accordion from "@/components/ui/Accordion";
import { faqs, maklonSteps, maklonTerms, packaging } from "@/lib/data";

export const metadata: Metadata = {
  title: "Maklon",
  description: "Layanan maklon abon dan dendeng dari CV Besuki Jaya Hanuris Sejahtera di Boyolali.",
};

export default function MaklonPage() {
  return (
    <>
      <PageHero title="Merek Anda, dapur kami" lead="Besuki memproduksi abon dan dendeng untuk dijual dengan merek Anda." bg="navy" images={["/img/maklon.jpg", "/img/kemasan-1.jpg", "/img/pengiriman.jpg", "/img/dapur.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon" />

      <Panel className="bg-amber px-6 py-16 text-navy-deep md:px-14 md:py-24">
        <h2 className="display text-[clamp(2.75rem,6vw,5.5rem)]">Alur kerja sama</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-4">
          {maklonSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} className="rounded-[2rem] bg-white p-7">
              <span className="display text-7xl text-brick">{i + 1}</span>
              <h3 className="display mt-4 text-3xl">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Panel>

      <Panel className="bg-cream">
        <div className="grid gap-12 p-8 md:grid-cols-2 md:p-16">
          <Reveal variant="left">
            <h2 className="display text-[clamp(2.75rem,5.5vw,5rem)] text-navy">Syarat kerja sama</h2>
            <dl className="mt-8 border-t border-navy/20">
              {maklonTerms.map((t) => (
                <div key={t.label} className="grid gap-1 border-b border-navy/20 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="font-bold text-navy">{t.label}</dt>
                  <dd className="text-muted">{t.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal variant="right">
            <h2 className="display text-[clamp(2.75rem,5.5vw,5rem)] text-navy">Contoh kemasan</h2>
            <ul className="mt-8 grid grid-cols-3 gap-4">
              {packaging.map((k) => (
                <li key={k.name} className="text-center">
                  <span className="relative block aspect-square overflow-hidden rounded-[1.5rem]"><Image src={k.img} alt={`Kemasan ${k.name}`} fill sizes="20vw" className="object-cover" /></span>
                  <span className="mt-3 block font-extrabold uppercase tracking-wide">{k.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Panel>

      <Panel className="bg-white px-2 md:px-6">
        <h2 className="display mb-8 text-[clamp(2.75rem,6vw,5.5rem)] text-navy">Pertanyaan umum</h2>
        <Accordion items={faqs} />
      </Panel>

    </>
  );
}
