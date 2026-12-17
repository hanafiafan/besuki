import type { Metadata } from "next";
import Image from "next/image";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import { companyMetrics, governancePillars, milestones, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Cerita, sejarah, tata kelola, dan kapabilitas CV Besuki Jaya Hanuris Sejahtera di Dukuh Besuki, Ampel, Boyolali.",
};

const ways = [
  { title: "Satu dapur terstandar", text: "Merek kami dan merek mitra diolah di dapur yang sama, dengan alur higienis dan kontrol suhu yang sama." },
  { title: "Takaran konsisten", text: "Bumbu dan rempah nusantara ditakar presisi, menjaga rasa di setiap batch tetap seragam." },
  { title: "Alur higienis & halal", text: "Dari perebusan hingga pengepresan minyak dan pengemasan, seluruh proses diawasi tim QC." },
];

export default function TentangPage() {
  return (
    <>
      <PageHero
        title="Dari Dukuh Besuki"
        lead="CV Besuki Jaya Hanuris Sejahtera (BJHS) tumbuh di sentra pangan olahan Kecamatan Ampel, Boyolali."
        bg="brown"
        images={["/img/generated/factory-hygienic.jpg", "/img/generated/product-abon-sapi.jpg", "/img/generated/csr-spices.jpg", "/img/generated/maklon-packaging.jpg"]}
      />
      <SectionTabs section="Tentang" current="/tentang" />

      <Panel className="bg-white p-6 md:p-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {companyMetrics.map((m) => (
            <div key={m.label} className="rounded-[1.5rem] bg-mist/60 p-6">
              <strong className="display block text-4xl text-cobalt">{m.value}</strong>
              <span className="mt-1 block text-sm font-extrabold text-navy">{m.label}</span>
              <p className="mt-2 text-xs leading-relaxed text-muted">{m.desc}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel className="bg-cream">
        <div className="grid items-center gap-10 p-6 md:grid-cols-2 md:p-14">
          <Reveal variant="left">
            <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Profil Perusahaan</p>
            <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,4rem)] text-navy">Dapur abon yang berdiri di tempat abon dibuat</h2>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              Dukuh Besuki dikenal sebagai sentra industri pangan di Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah. Dari sanalah Besuki mengolah abon sapi, abon ayam, dan dendeng berbumbu rempah.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">
              Selain mengembangkan merek mandiri, Besuki dipercaya sebagai mitra manufaktur kontrak (maklon) oleh berbagai brand kuliner di seluruh Indonesia.
            </p>
          </Reveal>
          <Reveal variant="right" className="relative aspect-[16/11] overflow-hidden rounded-[2rem]">
            <Image src="/img/generated/factory-hygienic.jpg" alt="Fasilitas dapur produksi higienis Besuki" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </Panel>

      <Panel className="bg-mist p-6 md:p-14">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Sejarah &amp; Pertumbuhan</p>
          <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] text-navy">Tonggak Perjalanan Besuki</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 90} className="rounded-[1.75rem] bg-white p-6">
              <span className="inline-block rounded-full bg-navy px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">{m.year}</span>
              <h3 className="display mt-4 text-xl text-navy">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </Panel>

      <Panel className="bg-amber px-6 py-14 text-navy-deep md:px-14 md:py-20">
        <h2 className="display max-w-[16ch] text-[clamp(2.5rem,5.5vw,4.75rem)]">Cara kami bekerja</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {ways.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 110} className="rounded-[2rem] bg-white p-7">
              <h3 className="display text-3xl">{w.title}</h3>
              <p className="mt-3 text-base text-muted">{w.text}</p>
            </Reveal>
          ))}
        </ul>
      </Panel>

      <Panel id="tata-kelola" className="bg-white p-6 md:p-14">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-cobalt">GCG &amp; Keberlanjutan</p>
            <h2 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] text-navy">Tata Kelola, Risiko &amp; K3L</h2>
          </div>
          <PillButton href="/tentang/fasilitas" variant="cobalt">Lihat Fasilitas &amp; QC</PillButton>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {governancePillars.map((g, i) => (
            <div key={g.title} className="rounded-[1.75rem] border border-mist bg-mist/40 p-6 md:p-7">
              <span className="text-xs font-extrabold uppercase tracking-widest text-cobalt">Pilar 0{i + 1}</span>
              <h3 className="display mt-2 text-2xl text-navy">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{g.desc}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel className="bg-navy text-white">
        <Reveal className="grid items-center gap-8 p-6 md:grid-cols-[1.5fr_1fr] md:p-14">
          <div>
            <h2 className="display text-[clamp(2.5rem,5.5vw,4.75rem)]">Kunjungi dapurnya</h2>
            <address className="mt-4 text-base not-italic text-white/85 md:text-lg">{site.address}</address>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <PillButton href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} variant="amber">Buka di peta</PillButton>
            <PillButton href="/hubungi-kami" variant="white">Hubungi kami</PillButton>
          </div>
        </Reveal>
      </Panel>
    </>
  );
}
