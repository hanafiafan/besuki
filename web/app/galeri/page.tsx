import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import CtaPanel from "@/components/ui/CtaPanel";
import Gallery from "@/components/sections/Gallery";

export const metadata: Metadata = { title: "Galeri", description: "Foto produk, dapur, dan proses produksi Besuki." };

export default function Page() {
  return (
    <>
      <PageHero title="Galeri" lead="Produk, dapur, dan proses kami dalam foto." bg="navy" images={["/img/serat.jpg", "/img/proses.jpg", "/img/kemasan-2.jpg", "/img/dapur.jpg"]} />
      <SectionTabs section="Media" current="/galeri" />
      <section className="bg-cream py-8 md:py-12">
        <div className="container-site"><Gallery /></div>
      </section>
      <CtaPanel title="Mau lihat langsung?" text="Kabari kami lebih dulu, supaya ada yang menyambut dan menemani Anda berkeliling." href="/hubungi-kami" label="Atur kunjungan" />
    </>
  );
}
