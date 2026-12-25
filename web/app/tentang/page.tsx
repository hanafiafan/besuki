import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import Timeline from "@/components/ui/Timeline";
import Title from "@/components/ui/Title";
import { certifications, companyMetrics, companyValues, governancePillars, milestones, missions, site, vision } from "@/lib/data";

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
        images={["/img/generated/heritage-braising.jpg", "/img/generated/abon-frying-fibers.jpg", "/img/generated/qc-moisture-lab.jpg"]}
      />
      <SectionTabs section="Tentang" current="/tentang" />

      <Panel className="bg-cream">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 p-6 md:grid-cols-2 md:gap-16 md:p-14">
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
        <dl data-g-stagger className="mx-auto grid max-w-[1400px] grid-cols-2 border-t border-navy/15 lg:grid-cols-4">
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

      {/* Visi & Misi resmi */}
      <Panel className="bg-navy px-6 py-14 text-white md:px-14 md:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div data-g-left className="will-change-transform">
            <span className="inline-block rounded-full bg-amber px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-deep">Visi Kami</span>
            <Title size="xl" className="mt-5">Pelopor abon terpercaya</Title>
            <blockquote className="mt-6 border-l-4 border-amber pl-5 text-lg leading-relaxed text-white/90 md:text-xl">
              &ldquo;{vision}&rdquo;
            </blockquote>
          </div>
          <div data-g-stagger>
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber">Misi Kami</span>
            <ol className="mt-5 divide-y divide-white/15 border-t border-white/15">
              {missions.map((item, i) => (
                <li key={item} data-g-item className="flex gap-4 py-4 text-base leading-relaxed text-white/90 will-change-transform md:text-lg">
                  <span className="display shrink-0 text-2xl text-amber">0{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Panel>

      {/* Nilai perusahaan resmi */}
      <Panel className="bg-amber px-6 py-14 text-navy-deep md:px-14 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <Title size="xl" className="max-w-[16ch]">Nilai inti perusahaan</Title>
          <ul data-g-fan className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companyValues.map((w, i) => (
              <li key={w.title} data-g-card className={`will-change-transform ${i === companyValues.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <TiltCard className="h-full rounded-[1.75rem]">
                  <div className="h-full rounded-[1.75rem] border border-navy-deep/15 bg-cream/90 p-7 shadow-sm">
                    <span className="display text-lg text-brick">0{i + 1}</span>
                    <h3 className="display mt-2 text-3xl text-navy md:text-4xl">{w.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-navy-deep/80 md:text-lg">{w.text}</p>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      {/* Legalitas & Sertifikasi Resmi */}
      <Panel id="legalitas" className="scroll-mt-28 bg-cream p-6 md:p-14">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-mist px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-cobalt">Terverifikasi Resmi</span>
              <Title size="xl" className="mt-3 max-w-[16ch] text-navy">Legalitas &amp; sertifikasi</Title>
            </div>
            <PillButton href="/tentang/proses-produksi" variant="cobalt">Lihat SOP &amp; kontrol CCP</PillButton>
          </div>
          <dl data-g-stagger className="grid gap-5 md:grid-cols-2">
            {certifications.map((c) => (
              <div key={c.code} data-g-item className="will-change-transform">
                <TiltCard className="h-full rounded-[1.75rem]">
                  <div className="h-full rounded-[1.75rem] border border-navy/15 bg-mist/60 p-6">
                    <dt className="text-xs font-extrabold uppercase tracking-wider text-cobalt">{c.category}</dt>
                    <dd className="mt-2">
                      <span className="display block text-xl text-navy md:text-2xl">{c.code}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted">{c.detail}</span>
                    </dd>
                  </div>
                </TiltCard>
              </div>
            ))}
          </dl>
        </div>
      </Panel>

      <Panel className="bg-mist p-6 md:p-14">
        <div className="mx-auto max-w-[1400px]">
          <Title size="xl" className="mb-12 max-w-[16ch] text-navy md:mb-16">Tonggak perjalanan Besuki</Title>
          <Timeline items={milestones.map((m) => ({ title: m.title, text: m.text, tag: m.year }))} />
        </div>
      </Panel>

      <Panel id="tata-kelola" className="scroll-mt-28 bg-cream p-6 md:p-14">
        <div className="mx-auto max-w-[1400px]">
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
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 p-6 md:grid-cols-[1.5fr_1fr] md:p-14">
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
