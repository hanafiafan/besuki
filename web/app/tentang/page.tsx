import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import Milestones from "@/components/sections/Milestones";
import Title from "@/components/ui/Title";
import CopyNumber from "@/components/ui/CopyNumber";
import { certifications, companyMetrics, companyValues, governancePillars, missions, site, vision } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Sejarah sejak 1984, visi, misi, legalitas BPOM RI MD & Halal BPJPH, serta tata kelola CV Besuki Jaya Hanuris Sejahtera di Besuki, Ampel, Boyolali.",
};

export default function TentangPage() {
  return (
    <GsapPageMotion>
      <PageHero
        title="Dari Besuki sejak 1984"
        lead="Lebih dari 40 tahun memproduksi abon sapi dan abon ayam berkualitas tinggi dari Ampel, Boyolali."
        bg="brown"
        photo="/img/generated/csr-spices.jpg"
     />
      <SectionTabs section="Tentang" current="/tentang" />

      <Panel className="bg-cream">
        <div className="container-site grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-16">
          <div data-g-left className="will-change-transform">
            <Title className="text-navy">Warisan kuliner 40+ tahun yang terus bertumbuh</Title>
            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
              Didirikan pada tahun {site.founded} oleh {site.founder} di Besuki, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah, usaha kami tumbuh dari keahlian pengolahan abon tradisional menjadi produsen pangan olahan terstandar di bawah {site.name} ({site.shortName}) dan {site.legacyEntity}.
            </p>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
              Selain menghadirkan lini merek sendiri seperti Abon Sapi Super 99, Abon Ayam 99, Super Asli, hingga Cap Podang, kami dipercaya sebagai mitra manufaktur kontrak (OEM, white label, dan private label) bagi berbagai perusahaan, distributor, dan pemilik merek di Indonesia.
            </p>
          </div>
          <div data-g-portal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] will-change-[clip-path]">
            <Image data-g-img src="/img/generated/heritage-braising.jpg" alt="Perebusan daging sapi bersama rempah di dapur Besuki sejak 1984" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover will-change-transform" />
          </div>
        </div>
        <dl data-g-stagger className="container-site grid grid-cols-2 border-t border-navy/15 lg:grid-cols-4">
          {companyMetrics.map((m, i) => (
            <div key={m.label} data-g-item className={`border-navy/15 p-6 will-change-transform md:p-10 ${i % 2 ? "border-l" : ""} ${i > 1 ? "max-lg:border-t" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="display text-3xl text-brick md:text-5xl">{m.value}</dt>
              <dd className="mt-3">
                <span className="block font-extrabold text-navy">{m.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{m.desc}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Panel>

      <Pita seed="tentang" shape="gelombang" tone="brick" from="bg-cream" to="bg-navy" words={["Sejak 1984", "Dari dapur Pak Winoto", "Besuki, Ampel", "Boyolali", "Abon sapi", "Abon ayam"]} />

      {/* Visi & Misi resmi: visinya dibaca besar, kata demi kata terisi saat digulir. */}
      <Panel className="bg-navy pb-16 pt-6 text-white md:pb-24">
        <div className="container-site">
          <h2 className="font-extrabold text-amber md:text-lg">Visi kami</h2>
          <p data-g-ink className="mt-4 max-w-[30ch] text-[clamp(1.75rem,4.1vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.02em] [font-stretch:85%]">
            {vision.split(" ").map((w, i) => <span key={i}>{w} </span>)}
          </p>
          <div className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
            <Title size="xl">Misi kami</Title>
            <ul data-g-stagger className="grid gap-x-12 sm:grid-cols-2">
              {missions.map((item, i) => (
                <li key={item} data-g-item className={`border-t border-white/30 py-6 text-base leading-relaxed text-white/90 md:text-lg ${i === missions.length - 1 ? "sm:col-span-2" : ""}`}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>

      {/* Nilai perusahaan resmi: kartu menumpuk seperti kemasan di rak. */}
      <Panel sticky className="bg-amber py-14 text-navy-deep md:py-20">
        <div className="container-site">
          <Title size="xl" className="max-w-[16ch]">Nilai inti perusahaan</Title>
          <ul className="mt-10">
            {companyValues.map((w, i) => (
              <li key={w.title} className="mb-5 last:mb-0 md:sticky" style={{ top: `calc(6.5rem + ${i * 1.75}rem)` }}>
                <div className={`grid gap-6 rounded-[2rem] p-7 md:min-h-[24rem] md:grid-cols-[1.6fr_1fr] md:items-end md:p-12 ${["bg-cream text-navy", "bg-cobalt text-white", "bg-navy-deep text-white"][i]}`}>
                  <h3 className="display self-start text-[clamp(2.9rem,9.5vw,8.5rem)] leading-[0.86]">{w.title}</h3>
                  <p className="text-base leading-relaxed opacity-90 md:text-lg">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      {/* Legalitas & Sertifikasi Resmi */}
      <Panel id="legalitas" className="scroll-mt-28 bg-cream py-12 md:py-16">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Title size="xl" className="max-w-[16ch] text-navy">Legalitas &amp; sertifikasi</Title>
            </div>
            <PillButton href="/tentang/proses-produksi" variant="cobalt">Lihat SOP &amp; kontrol CCP</PillButton>
          </div>
          <ul data-g-stagger className="grid border-t-2 border-navy md:grid-cols-2 md:gap-x-14">
            {certifications.map((c) => (
              <li key={c.code} data-g-item className="border-b border-navy/20 py-6">
                <p className="text-sm font-bold text-cobalt">{c.category}</p>
                <div className="mt-2 space-y-2">{c.code.split(" · ").map((n) => <CopyNumber key={n} text={n} />)}</div>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Milestones />

      <Panel id="tata-kelola" className="scroll-mt-28 bg-cream py-12 md:py-16">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <Title size="xl" className="max-w-[14ch] text-navy">Tata kelola, risiko, dan K3L</Title>
            <PillButton href="/tentang/fasilitas" variant="cobalt">Lihat fasilitas &amp; QC</PillButton>
          </div>
          <ul data-g-stagger className="grid border-t-2 border-navy md:grid-cols-2">
            {governancePillars.map((g, i) => (
              <li key={g.title} data-g-item className={`group border-b border-navy/15 py-7 will-change-transform md:py-9 ${i % 2 ? "md:pl-10" : "md:border-r md:pr-10"}`}>
                <h3 className="display text-2xl text-navy transition-colors duration-300 group-hover:text-cobalt md:text-3xl">{g.title}</h3>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-muted">{g.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel className="bg-navy text-white">
        <div className="container-site grid items-center gap-8 py-12 md:grid-cols-[1.5fr_1fr] md:py-16">
          <div data-g-left className="will-change-transform">
            <Title size="xl">Kunjungi dapurnya</Title>
            <address className="mt-4 text-base not-italic text-white/85 md:text-lg">{site.address}</address>
          </div>
          <div data-g-right className="flex flex-wrap gap-3 will-change-transform md:justify-end">
            <PillButton href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} variant="amber">Buka di peta</PillButton>
            <PillButton href="/hubungi-kami" variant="white">Hubungi kami</PillButton>
          </div>
        </div>
      </Panel>
    </GsapPageMotion>
  );
}
