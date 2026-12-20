import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import TrustStrip from "@/components/sections/TrustStrip";
import Showcase from "@/components/sections/Showcase";
import Kitchen from "@/components/sections/Kitchen";
import Maklon from "@/components/sections/Maklon";
import Marquee from "@/components/sections/Marquee";
import Bento from "@/components/sections/Bento";
import Manifesto from "@/components/sections/Manifesto";
import CompanyOverview from "@/components/sections/CompanyOverview";
import News from "@/components/sections/News";
import SectionDock from "@/components/ui/SectionDock";

export default function Home() {
  return (
    <>
      <SectionDock />
      <div id="sec-hero"><Hero /></div>
      <Categories />
      <TrustStrip />
      <div id="sec-produk"><Showcase /></div>
      <div id="sec-dapur"><Kitchen /></div>
      <div id="sec-maklon"><Maklon /></div>
      <Marquee />
      <Bento />
      <div id="sec-filosofi"><Manifesto /></div>
      <div id="sec-legalitas"><CompanyOverview /></div>
      <div id="sec-berita"><News /></div>
    </>
  );
}
