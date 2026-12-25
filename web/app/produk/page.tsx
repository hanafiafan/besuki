import type { Metadata } from "next";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Pita from "@/components/ui/Pita";
import CtaPanel from "@/components/ui/CtaPanel";
import BrandLines from "@/components/sections/BrandLines";
import ProductGrid from "@/components/sections/ProductGrid";

export const metadata: Metadata = {
  title: "Produk",
  description: "Abon sapi dan abon ayam dari Besuki, Ampel, Boyolali.",
};

export default function ProdukPage() {
  return (
    <>
      <PageHero title="Produk Besuki" lead="Abon sapi dan abon ayam. Diolah di satu dapur, dari rebusan sampai kemasan." images={["/img/generated/product-abon-sapi.jpg", "/img/generated/product-abon-ayam.jpg", "/img/generated/abon-frying-fibers.jpg"]} />
      <SectionTabs section="Produk" current="/produk" />
      <ProductGrid />
      <Pita seed="produk" shape="silang" tone="brick" tone2="amber" from="bg-cream" to="bg-navy" words={["Manis", "Pedas", "Original", "Serat panjang", "Ringan", "Gurih", "Renyah"]} />
      <BrandLines />
      <CtaPanel title="Ingin produk dengan merek Anda?" text="Besuki menerima pesanan maklon abon sapi dan abon ayam." href="/maklon" label="Lihat alur maklon" />
    </>
  );
}
