import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Pita from "@/components/ui/Pita";
import SectionTabs from "@/components/ui/SectionTabs";
import CtaPanel from "@/components/ui/CtaPanel";
import ProcessStage from "@/components/sections/ProcessStage";

export const metadata: Metadata = {
  title: "Proses Produksi & CCP",
  description: "Enam tahap SOP produksi abon sapi dan abon ayam Besuki dengan 2 Critical Control Point (100°C 6 jam & 140°C 30 menit) hingga uji kadar air.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Proses produksi & CCP"
        lead="Enam tahap SOP resmi berstandar CPPOB dengan 2 Critical Control Point (CCP) suhu dan waktu dari sortasi bahan baku hingga uji kadar air."
        bg="brown"
        photo="/img/generated/abon-frying-fibers.jpg"
     />
      <SectionTabs section="Tentang" current="/tentang/proses-produksi" />
      <ProcessStage />
      <Pita seed="proses" shape="silang" tone="navy" tone2="brick" from="bg-cobalt" to="bg-amber" words={["Cuci", "Sortasi", "Rebus 6 jam", "Suwir searah serat", "Goreng 30 menit", "Pres minyak", "Uji kadar air", "Kemas"]} />
      <CtaPanel title="Lihat fasilitas & QC" text="Dapur berstandar CPPOB, uji moisture analyzer, dan pengemasan higienis." href="/tentang/fasilitas" label="Lihat fasilitas" />
    </>
  );
}
