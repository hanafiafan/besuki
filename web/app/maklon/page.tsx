import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import Title from "@/components/ui/Title";
import Accordion from "@/components/ui/Accordion";
import CtaPanel from "@/components/ui/CtaPanel";
import MaklonWorkflowStage from "@/components/sections/MaklonWorkflowStage";
import { faqs, maklonAdvantages, maklonTerms, packaging } from "@/lib/data";

export const metadata: Metadata = {
  title: "Maklon (OEM & White Label)",
  description: "Layanan maklon (OEM), white label, dan private label abon sapi, abon ayam, & dendeng dari CV Besuki Jaya Hanuris Sejahtera sejak 1984.",
};

const tilt = ["-rotate-6", "rotate-3", "-rotate-2"];

export default function MaklonPage() {
  return (
    <>
      <PageHero
        title="Merek Anda, dapur kami"
        lead="Layanan maklon (OEM), white label, dan private label abon serta dendeng berstandar BPOM RI MD, Halal BPJPH, dan CPPOB."
        bg="navy"
        images={["/img/generated/maklon-consultation.jpg", "/img/generated/packaging-lineup.jpg", "/img/generated/news-distribution.jpg"]}
      />
      <SectionTabs section="Maklon & Mitra" current="/maklon" />

      {/* 8 Tahap Alur Kerja Sama Resmi (Pinned Horizontal Track di desktop, swipe di mobile) */}
      <MaklonWorkflowStage />

      {/* 9 Keunggulan Bermitra dengan Besuki */}
      <Panel className="bg-navy px-6 py-16 text-white md:px-14 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber">Mengapa Memilih Besuki</span>
              <Title size="xl" className="mt-3 max-w-[16ch]">Keunggulan mitra maklon</Title>
            </div>
            <Reveal delay={200}><PillButton href="/tentang#legalitas" variant="amber">Lihat sertifikasi</PillButton></Reveal>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {maklonAdvantages.map((a, i) => (
              <Reveal as="li" key={a.title} variant={i % 3 === 0 ? "tilt-l" : i % 3 === 1 ? "rise-scale" : "tilt-r"} delay={50 + i * 45}>
                <TiltCard className="h-full rounded-[1.5rem]">
                  <div className="h-full rounded-[1.5rem] border border-white/15 bg-white/5 p-6">
                    <span className="display text-lg text-amber">0{i + 1}</span>
                    <h3 className="display mt-2 text-2xl">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{a.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel className="bg-cream">
        <div className="mx-auto grid max-w-[1400px] gap-14 p-6 md:grid-cols-2 md:p-14 lg:gap-20">
          <div>
            <Title className="text-navy">Syarat kerja sama</Title>
            <dl className="mt-8 border-t-2 border-navy">
              {maklonTerms.map((t, i) => (
                <Reveal key={t.label} variant="right" delay={i * 90} className="grid gap-1 border-b border-navy/15 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="font-extrabold text-navy">{t.label}</dt>
                  <dd className="text-muted">{t.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
          <div>
            <Title className="text-navy">Contoh kemasan</Title>
            <ul className="mt-10 grid grid-cols-3 gap-4 md:gap-6">
              {packaging.map((k, i) => (
                <Reveal as="li" key={k.name} variant="pop" delay={i * 130} className="group text-center">
                  <span className={`relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] border-[5px] border-white shadow-[0_18px_30px_-14px_rgb(10_18_48/0.5)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:rotate-0 ${tilt[i]}`}>
                    <Image src={k.img} alt={`Kemasan ${k.name}`} fill sizes="(min-width: 768px) 15vw, 30vw" className="object-cover" />
                  </span>
                  <span className="display mt-4 block text-xl text-navy md:text-2xl">{k.name}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Panel>

      <Panel sticky className="bg-mist p-6 md:p-14">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal variant="left" className="lg:sticky lg:top-28 lg:self-start">
            <Title size="xl" className="text-navy">Pertanyaan umum</Title>
          </Reveal>
          <Reveal variant="right"><Accordion items={faqs} /></Reveal>
        </div>
      </Panel>

      <CtaPanel bg="navy" title="Siap memulai?" text="Isi kebutuhan Anda atau konsultasi langsung via WhatsApp, kami balas dengan penawaran." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
