import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Reveal from "@/components/ui/Reveal";
import SectionTabs from "@/components/ui/SectionTabs";
import Title from "@/components/ui/Title";
import CareerJobs from "@/components/sections/CareerJobs";
import ContactForm from "@/components/forms/ContactForm";
import { careerBenefits } from "@/lib/data";

export const metadata: Metadata = {
  title: "Karier & Lowongan",
  description: "Bergabung dengan tim manufaktur pangan CV Besuki Jaya Hanuris Sejahtera di Ampel, Boyolali.",
};

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero
        title="Karier di Besuki"
        lead="Tumbuh bersama tim manufaktur pangan olahan di Dukuh Besuki, Boyolali. Kami menghargai ketelitian, integritas, dan semangat bertumbuh."
        bg="brown"
        images={["/img/generated/qc-moisture-lab.jpg", "/img/generated/heritage-braising.jpg", "/img/generated/news-distribution.jpg"]}
      />
      <SectionTabs section="Kontak & Karir" current="/karier" />

      <Panel className="bg-cream p-6 md:p-14">
        <div className="mx-auto max-w-[1400px]">
        <Title size="xl" className="max-w-[14ch] text-navy">Nilai dan budaya kerja</Title>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {careerBenefits.map((b, i) => (
            <Reveal as="li" key={b.title} variant={i % 2 === 0 ? "tilt-l" : "rise-scale"} delay={i * 90} className="border-t-4 border-brick pt-5">
              <h3 className="display text-2xl text-navy">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{b.text}</p>
            </Reveal>
          ))}
        </ul>
        </div>
      </Panel>

      <Panel className="bg-mist p-6 md:p-14">
        <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Title size="xl" className="text-navy">Informasi rekrutmen</Title>
          <Reveal as="p" delay={200} className="max-w-md text-muted">Pantau ketersediaan posisi aktif atau kirimkan profil Anda untuk bergabung dalam database talenta Besuki.</Reveal>
        </div>
        <Reveal variant="fold"><CareerJobs /></Reveal>
        </div>
      </Panel>

      <Panel id="magang" className="scroll-mt-28 bg-navy text-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 p-6 md:grid-cols-2 md:p-14">
          <div data-g-portal className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] will-change-[clip-path]">
            <Image data-g-img src="/img/generated/qc-moisture-lab.jpg" alt="Peserta magang belajar di laboratorium QC Besuki" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover will-change-transform" />
          </div>
          <div data-g-right className="will-change-transform">
            <Title size="xl">Program magang dan PKL</Title>
            <Reveal as="p" delay={200} className="mt-5 max-w-[56ch] text-base leading-relaxed text-white/85 md:text-lg">
              Besuki membuka pintu bagi siswa SMK (Tata Boga / APHP) dan mahasiswa (Teknologi Pangan, Manajemen, Komunikasi) untuk belajar langsung di lini produksi, laboratorium QC, hingga pemasaran digital.
            </Reveal>
            <Reveal delay={300}>
              <a href="#lamaran" className="group mt-7 inline-flex items-center gap-3 rounded-full bg-amber px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-navy-deep transition-colors hover:bg-white">
                Ajukan magang
                <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
              </a>
            </Reveal>
          </div>
        </div>
      </Panel>

      <Panel id="lamaran" sticky className="scroll-mt-28 bg-cream">
        <div className="mx-auto grid max-w-[1400px] gap-10 p-6 md:grid-cols-[1fr_1.3fr] md:p-14">
          <Reveal variant="left" className="md:sticky md:top-28 md:self-start">
            <Title size="xl" className="text-navy">Formulir minat karier</Title>
            <Reveal as="p" delay={200} className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted md:text-lg">
              Tuliskan posisi yang Anda minati beserta ringkasan pengalaman kerja atau pendidikan Anda. Tim HR Besuki akan meninjau dan menghubungi kandidat yang sesuai.
            </Reveal>
          </Reveal>
          <Reveal variant="fold" delay={120}>
            <ContactForm defaultSubject="Karier" note={"Posisi yang diminati:\nPengalaman / Pendidikan:\n"} />
          </Reveal>
        </div>
      </Panel>
    </GsapPageMotion>
  );
}
