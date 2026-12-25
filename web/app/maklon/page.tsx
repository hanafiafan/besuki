import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import Title from "@/components/ui/Title";
import Accordion from "@/components/ui/Accordion";
import CtaPanel from "@/components/ui/CtaPanel";
import MaklonWorkflowStage from "@/components/sections/MaklonWorkflowStage";
import { faqs, maklonAdvantages, maklonTerms, packaging } from "@/lib/data";

export const metadata: Metadata = {
  title: "Maklon (OEM & White Label)",
  description: "Layanan maklon (OEM), white label, dan private label abon sapi dan abon ayam dari CV Besuki Jaya Hanuris Sejahtera sejak 1984.",
};

const tilt = ["-rotate-6", "rotate-3", "-rotate-2"];

export default function MaklonPage() {
  return (
    <GsapPageMotion>
      <PageHero
        title="Merek Anda, dapur kami"
        lead="Layanan maklon (OEM), white label, dan private label abon sapi dan abon ayam berstandar BPOM RI MD, Halal BPJPH, dan CPPOB."
        bg="navy"
        photo="/img/generated/packaging-lineup.jpg"
     />
      <SectionTabs section="Maklon & Mitra" current="/maklon" />

      {/* 8 Tahap Alur Kerja Sama Resmi */}
      <MaklonWorkflowStage />

      <Pita seed="maklon" shape="silang" tone="brick" tone2="cobalt" from="bg-navy" to="bg-navy" words={["OEM", "White label", "Private label", "MOQ fleksibel", "Resep dirahasiakan", "Merek Anda"]} />

      {/* Keunggulan Bermitra dengan Besuki */}
      <Panel className="bg-navy pb-20 pt-8 text-white md:pb-28">
        <div className="container-site">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Title size="xl" className="max-w-[16ch]">Yang Anda dapat sebagai mitra</Title>
            </div>
            <Reveal delay={200}><PillButton href="/tentang#legalitas" variant="amber">Lihat sertifikasi</PillButton></Reveal>
          </div>
          {/* Tiga kolom bergeser beda laju; kolom tengah dibuka foto. */}
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:pt-6">
            {[0, 1, 2].map((c) => (
              <div key={c} data-g-drift={[36, -28, 60][c]} className={`flex flex-col gap-5 will-change-transform lg:gap-8 ${["", "lg:pt-16", "sm:max-lg:col-span-2 lg:pt-28"][c]}`}>
                {c === 1 && (
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] max-sm:hidden">
                    <Image src="/img/generated/maklon-sampel.jpg" alt="Sesi konsultasi sampel dan prototipe kemasan bersama mitra" fill sizes="(min-width: 1024px) 28rem, 50vw" className="object-cover" />
                  </div>
                )}
                <ul className="flex flex-col gap-5 lg:gap-8">
                  {maklonAdvantages.slice([0, 4, 6][c], [4, 6, 9][c]).map((a) => (
                    <li key={a.title} className="border-t-[3px] border-amber pt-4">
                      <h3 className="display text-3xl md:text-4xl">{a.title}</h3>
                      <p className="mt-3 max-w-[44ch] leading-relaxed text-white/85">{a.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Panel className="bg-cream">
        <div className="container-site grid gap-14 py-12 md:grid-cols-2 md:py-16 lg:gap-20">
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

      <Panel sticky className="bg-mist py-12 md:py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal variant="left" className="lg:sticky lg:top-28 lg:self-start">
            <Title size="xl" className="text-navy">Pertanyaan umum</Title>
          </Reveal>
          <Reveal variant="right"><Accordion items={faqs} /></Reveal>
        </div>
      </Panel>

      <CtaPanel bg="navy" title="Siap memulai?" text="Isi kebutuhan Anda atau konsultasi langsung via WhatsApp, kami balas dengan penawaran." href="/maklon/penawaran" label="Minta penawaran" />
    </GsapPageMotion>
  );
}
