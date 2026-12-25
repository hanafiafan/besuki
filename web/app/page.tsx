import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Showcase from "@/components/sections/Showcase";
import Manifesto from "@/components/sections/Manifesto";
import Kitchen from "@/components/sections/Kitchen";
import Maklon from "@/components/sections/Maklon";
import CompanyOverview from "@/components/sections/CompanyOverview";
import News from "@/components/sections/News";
import CtaPanel from "@/components/ui/CtaPanel";

// Alur beranda: siapa kami, buktinya, produknya, cara memasaknya, tawaran maklon, izinnya, kabar, ajakan.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Showcase />
      <Manifesto />
      <Kitchen />
      <Maklon />
      <CompanyOverview />
      <News />
      <CtaPanel title="Punya produk yang ingin dibuat?" text="Ceritakan produk, kemasan, dan perkiraan jumlahnya. Yang belum pasti kita bahas bersama." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
