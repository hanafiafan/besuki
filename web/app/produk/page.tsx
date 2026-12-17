import type { Metadata } from "next";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import CtaPanel from "@/components/ui/CtaPanel";
import ProductGrid from "@/components/sections/ProductGrid";

export const metadata: Metadata = {
  title: "Produk",
  description: "Abon sapi, abon ayam, dan dendeng dari Dukuh Besuki, Ampel, Boyolali.",
};

export default function ProdukPage() {
  return (
    <>
      <PageHero title="Produk Besuki" lead="Abon sapi, abon ayam, dan dendeng. Diolah di satu dapur, dari rebusan sampai kemasan." images={["/img/produk-1.jpg", "/img/produk-2.jpg", "/img/produk-3.jpg", "/img/produk-1.jpg"]} />
      <SectionTabs section="Produk" current="/produk" />
      <Panel className="bg-white p-0 md:p-4"><ProductGrid /></Panel>
      <CtaPanel title="Ingin produk dengan merek Anda?" text="Besuki menerima pesanan maklon abon dan dendeng." href="/maklon" label="Lihat alur maklon" />
    </>
  );
}
