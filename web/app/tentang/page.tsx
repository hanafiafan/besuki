import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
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

      {/* Visi & Misi resmi */}
      <Panel className="bg-navy py-14 text-white md:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div data-g-left className="will-change-transform">
            <Title size="xl">Visi kami</Title>
            <blockquote className="mt-6 border-l-4 border-amber pl-5 text-lg leading-relaxed text-white/90 md:text-xl">
              &ldquo;{vision}&rdquo;
            </blockquote>
          </div>
          <div data-g-stagger>
            <Title size="xl">Misi kami</Title>
            <ol className="mt-6 divide-y divide-white/15 border-t border-white/15">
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
      <Panel className="bg-amber py-14 text-navy-deep md:py-20">
        <div className="container-site">
          <Title size="xl" className="max-w-[16ch]">Nilai inti perusahaan</Title>
          <ul data-g-fan className="mt-12 grid gap-6 md:grid-cols-3">
            {companyValues.map((w) => (
              <li key={w.title} data-g-card className="will-change-transform">
                <div className="h-full rounded-[1.75rem]">
                  <div className="h-full rounded-[1.75rem] border border-navy-deep/15 bg-cream/90 p-7 shadow-sm">
                    <h3 className="display text-3xl text-navy md:text-4xl">{w.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-navy-deep/80 md:text-lg">{w.text}</p>
                  </div>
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
                <p className="display mt-1.5 text-2xl text-navy [overflow-wrap:anywhere] md:text-3xl">{c.code}</p>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel className="bg-mist py-12 md:py-16">
        <div className="container-site">
          <Title size="xl" className="mb-12 max-w-[16ch] text-navy md:mb-16">Tonggak perjalanan Besuki</Title>
          <Timeline items={milestones.map((m) => ({ title: m.title, text: m.text, tag: m.year }))} />
        </div>
      </Panel>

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
