import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import Pita from "@/components/ui/Pita";
import CtaPanel from "@/components/ui/CtaPanel";
import Gallery from "@/components/sections/Gallery";
import { getCmsContent } from "@/lib/cms";

export const metadata: Metadata = { title: "Galeri", description: "Foto produk, dapur, dan proses produksi Besuki." };

export default async function Page() {
  const { gallery } = await getCmsContent();
  return (
    <>
      <PageHero title="Galeri" lead="Produk, dapur, dan proses kami dalam foto." bg="navy" images={["/img/serat.jpg", "/img/proses.jpg", "/img/kemasan-2.jpg", "/img/dapur.jpg"]} />
      <SectionTabs section="Media" current="/galeri" />
      <section className="bg-cream py-8 md:py-12">
        <div className="container-site"><Gallery items={gallery} /></div>
      </section>
      <Pita seed="galeri" shape="silang" tone="cobalt" tone2="brick" from="bg-cream" to="bg-amber" words={["Dapur", "Rempah", "Serat", "Pengemasan", "Lab QC", "Gudang"]} />
      <CtaPanel title="Mau lihat langsung?" text="Kabari kami lebih dulu, supaya ada yang menyambut dan menemani Anda berkeliling." href="/hubungi-kami" label="Atur kunjungan" />
    </>
  );
}
