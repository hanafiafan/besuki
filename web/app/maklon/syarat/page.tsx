import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import CtaPanel from "@/components/ui/CtaPanel";
import Title from "@/components/ui/Title";
import { maklonTerms, prepare } from "@/lib/data";

export const metadata: Metadata = { title: "Syarat Kerja Sama Maklon", description: "Ketentuan maklon Besuki, pembagian peran pabrik vs mitra, dan data yang perlu Anda siapkan." };

const responsibilities = [
  { area: "Bahan baku & rempah", factory: "Pengadaan & sortasi daging sapi/ayam segar serta rempah terkurasi", partner: "Menentukan standar profil bahan & spesifikasi target" },
  { area: "Formulasi R&D & sampel", factory: "Menyusun resep rahasia, uji rasa, dan revisi sampel", partner: "Uji cicip & memberikan persetujuan sampel final (Approval)" },
  { area: "Produksi & kontrol CCP", factory: "Produksi berstandar CPPOB (rebus 100°C 6 jam & goreng 140°C 30 menit)", partner: "Menyetujui jadwal produksi & volume per batch" },
  { area: "Uji QC & kadar air", factory: "Pengujian kadar air (moisture analyzer) & organoleptik tiap batch", partner: "Menerima laporan kesesuaian mutu dengan sampel" },
  { area: "Kemasan & desain label", factory: "Menyediakan kemasan standar/curah PP 1 kg & penyegelan higienis", partner: "Menyiapkan merek, desain label, atau kemasan khusus (dapat dibantu tim kami)" },
  { area: "Legalitas & distribusi", factory: "Dukungan dokumen fasilitas CPPOB, Halal, & pendampingan izin edar", partner: "Menentukan kanal penjualan, harga ritel, dan tujuan pengiriman" },
];

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Syarat kerja sama" lead="Ketentuan maklon (OEM & White Label), pembagian peran pabrik vs mitra, serta data yang sebaiknya Anda siapkan." bg="brown" images={["/img/generated/packaging-lineup.jpg", "/img/generated/maklon-consultation.jpg", "/img/generated/qc-moisture-lab.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/syarat" />
      <Panel className="bg-cream">
        <div className="container-site grid gap-12 py-12 md:grid-cols-2 md:py-16">
          <div data-g-left className="will-change-transform">
            <Title size="xl" className="text-navy">Ketentuan</Title>
            <dl data-g-stagger className="mt-8 border-t-2 border-navy">
              {maklonTerms.map((t) => (
                <div key={t.label} data-g-item className="border-b border-navy/15 py-5 will-change-transform">
                  <dt className="font-extrabold text-navy">{t.label}</dt>
                  <dd className="mt-1 text-base text-muted md:text-lg">{t.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-g-right className="will-change-transform">
            <Title size="xl" className="text-navy">Yang perlu disiapkan</Title>
            <ul data-g-stagger className="mt-8 space-y-4">
              {prepare.map((p) => (
                <li key={p} data-g-item className="flex gap-4 text-base will-change-transform md:text-lg">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-cobalt text-white" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>

      {/* Matriks pembagian peran B2B */}
      <Panel className="bg-mist">
        <div className="container-site py-12 md:py-16">
          <span className="inline-block rounded-full bg-cobalt/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-cobalt">
            Transparansi Kemitraan B2B
          </span>
          <Title size="xl" className="mt-3 max-w-[18ch] text-navy">Pembagian tugas pabrik &amp; mitra</Title>
          <div data-g-stagger className="mt-8 overflow-hidden rounded-3xl border border-navy/15 bg-white shadow-sm">
            <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] gap-6 bg-navy px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-amber md:grid">
              <span>Tahap / Aspek</span>
              <span>Disediakan Pabrik Besuki</span>
              <span>Disiapkan Mitra / Klien</span>
            </div>
            <ul className="divide-y divide-navy/10">
              {responsibilities.map((r) => (
                <li key={r.area} data-g-item className="grid gap-3 p-5 will-change-transform md:grid-cols-[1fr_1.3fr_1.3fr] md:items-center md:gap-6 md:px-6 md:py-5">
                  <span className="font-extrabold text-navy">{r.area}</span>
                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cobalt md:hidden">Pabrik Besuki</span>
                    <span className="text-sm leading-relaxed text-muted md:text-base">{r.factory}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-brick md:hidden">Mitra / Klien</span>
                    <span className="text-sm leading-relaxed text-muted md:text-base">{r.partner}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>

      <CtaPanel title="Sudah punya datanya?" text="Kirim permintaan penawaran. Yang belum lengkap kita bahas bersama." href="/maklon/penawaran" label="Minta penawaran" />
    </GsapPageMotion>
  );
}
