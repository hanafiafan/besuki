import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import CtaPanel from "@/components/ui/CtaPanel";
import ArticleGrid from "@/components/sections/ArticleGrid";
import { articles } from "@/lib/data";

export const metadata: Metadata = { title: "Berita & Kegiatan", description: "Kabar terbaru, kegiatan kemitraan, dan program CSR dari Besuki." };

export default function BeritaPage() {
  return (
    <>
      <PageHero
        title="Kabar dari Besuki"
        lead="Berita perusahaan, kegiatan kemitraan maklon, program CSR lokal, dan edukasi pengolahan pangan."
        bg="brown"
        images={["/img/generated/factory-hygienic.jpg", "/img/generated/maklon-packaging.jpg", "/img/generated/csr-spices.jpg", "/img/generated/news-distribution.jpg"]}
      />
      <SectionTabs section="Media" current="/berita" />
      <section className="bg-cream py-8 md:py-12">
        <div className="container-site"><ArticleGrid items={articles} /></div>
      </section>
      <CtaPanel title="Ada yang ingin ditanyakan?" text="Media, komunitas, dan calon mitra bisa menghubungi kami langsung." href="/hubungi-kami" label="Hubungi kami" />
    </>
  );
}
