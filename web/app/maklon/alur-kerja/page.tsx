import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Pita from "@/components/ui/Pita";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapRailStage from "@/components/ui/GsapRailStage";
import CtaPanel from "@/components/ui/CtaPanel";
import { stepDetails } from "@/lib/data";

export const metadata: Metadata = {
  title: "Alur Kerja Sama Maklon (8 Tahap)",
  description: "Delapan tahap kerja sama maklon Besuki: Consult, Develop, Sample, Approval, Produce, QC, Packing, dan Delivery.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Alur kerja sama" lead="Delapan tahap terstruktur dari konsultasi dan pengembangan resep hingga QC dan pengiriman tepat waktu." bg="navy" pita={["Consult", "Develop", "Sample", "Approval", "Produce", "QC", "Packing", "Delivery"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/alur-kerja" />
      {/* Dua pihak, satu jalur: tugas Anda di kiri, tugas kami di kanan, bertemu di nomor tahap. */}
      <section className="relative overflow-hidden bg-amber">
        <span aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-1/2 bg-navy md:block" />
        <GsapRailStage railColor="bg-brick" trackColor="bg-white" railLeftClass="left-1/2">
          <div aria-hidden="true" className="hidden grid-cols-[1fr_15rem_1fr] pt-20 md:grid">
            <p className="display text-right text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.86] text-navy-deep">Anda</p>
            <p className="display col-start-3 text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.86] text-white">Besuki</p>
          </div>
          <ol className="relative py-10 md:py-16">
            {stepDetails.map((s, i) => (
              <li key={s.code} data-rail-item className="grid gap-3 py-7 md:grid-cols-[1fr_15rem_1fr] md:items-center md:gap-0 md:py-9">
                <div className="flex items-center gap-4 md:order-2 md:mx-4 md:flex-col md:gap-3 md:text-center">
                  <span aria-hidden="true" className="display grid size-16 shrink-0 place-items-center rounded-full bg-brick text-4xl text-white md:size-24 md:text-6xl">{i + 1}</span>
                  <h2 className="display text-3xl text-navy-deep md:rounded-full md:bg-white md:px-5 md:py-2.5 md:text-2xl">{s.title}</h2>
                </div>
                <p className="bg-cream p-5 text-base leading-relaxed text-navy-deep md:order-1 md:justify-self-end md:bg-transparent md:p-0 md:text-right md:text-lg lg:max-w-[34ch]"><strong className="block md:sr-only">Tugas Anda: </strong>{s.you}</p>
                <p className="bg-navy p-5 text-base leading-relaxed text-white md:order-3 md:bg-transparent md:p-0 md:text-lg lg:max-w-[34ch]"><strong className="block text-amber md:sr-only">Tugas Besuki: </strong>{s.we}</p>
              </li>
            ))}
          </ol>
        </GsapRailStage>
      </section>
      <Pita seed="alur-kerja" shape="gelombang" tone="brick" from="bg-amber" fromRight="bg-navy" to="bg-navy" words={["Cicipi dulu sampelnya", "Setujui", "Baru diproduksi", "Diperiksa QC", "Disegel", "Dikirim"]} />
      <CtaPanel bg="navy" title="Siap memulai?" text="Isi kebutuhan Anda, kami balas dengan penawaran." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
