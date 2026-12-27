import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import Pita from "@/components/ui/Pita";
import CtaPanel from "@/components/ui/CtaPanel";
import ArticleGrid from "@/components/sections/ArticleGrid";
import { getCmsContent } from "@/lib/cms";

export const metadata: Metadata = { title: "Berita & Kegiatan", description: "Kabar terbaru, kegiatan kemitraan, dan program CSR dari Besuki." };

export default async function BeritaPage() {
  const { articles } = await getCmsContent();
  return (
    <>
      <PageHero
        title="Kabar dari Besuki"
        lead="Berita perusahaan, kegiatan kemitraan maklon, program CSR lokal, dan edukasi pengolahan pangan."
        bg="brown"
        pita={["Berita", "Kegiatan", "CSR"]}
     />
      <SectionTabs section="Media" current="/berita" />
      <section className="bg-cream py-8 md:py-12">
        <div className="container-site"><ArticleGrid items={articles} /></div>
      </section>
      <Pita seed="berita" shape="miring" tone="brick" from="bg-cream" to="bg-amber" words={["Berita perusahaan", "Kegiatan kemitraan", "CSR", "Edukasi pangan"]} />
      <CtaPanel title="Ada yang ingin ditanyakan?" text="Media, komunitas, dan calon mitra bisa menghubungi kami langsung." href="/hubungi-kami" label="Hubungi kami" />
    </>
  );
}
