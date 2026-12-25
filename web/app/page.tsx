import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Showcase from "@/components/sections/Showcase";
import Manifesto from "@/components/sections/Manifesto";
import Kitchen from "@/components/sections/Kitchen";
import Maklon from "@/components/sections/Maklon";
import CompanyOverview from "@/components/sections/CompanyOverview";
import News from "@/components/sections/News";
import Pita from "@/components/ui/Pita";
import CtaPanel from "@/components/ui/CtaPanel";

// Alur beranda: siapa kami, buktinya, produknya, cara memasaknya, tawaran maklon, izinnya, kabar, ajakan.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Showcase />
      <Pita seed="beranda" shape="silang" tone="amber" tone2="cobalt" from="bg-mist" to="bg-cream" words={["Abon sapi", "Abon ayam", "Sejak 1984", "Dari Besuki", "Halal BPJPH", "BPOM RI MD"]} />
      <Manifesto />
      <Kitchen />
      <Maklon />
      <CompanyOverview />
      <Pita seed="beranda-kabar" shape="gelombang" tone="brick" from="bg-mist" to="bg-brown" words={["Direbus 6 jam", "Disuwir searah serat", "Digoreng 30 menit", "Dipres", "Dikemas rapat"]} />
      <News />
      <CtaPanel title="Punya produk yang ingin dibuat?" text="Ceritakan produk, kemasan, dan perkiraan jumlahnya. Yang belum pasti kita bahas bersama." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
