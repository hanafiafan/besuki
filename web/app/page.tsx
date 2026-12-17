import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import Showcase from "@/components/sections/Showcase";
import Kitchen from "@/components/sections/Kitchen";
import Maklon from "@/components/sections/Maklon";
import Marquee from "@/components/sections/Marquee";
import Bento from "@/components/sections/Bento";
import Manifesto from "@/components/sections/Manifesto";
import CompanyOverview from "@/components/sections/CompanyOverview";
import News from "@/components/sections/News";
import Reveal from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Reveal><Showcase /></Reveal>
      <Kitchen />
      <Maklon />
      <Marquee />
      <Bento />
      <Manifesto />
      <Reveal><CompanyOverview /></Reveal>
      <Reveal><News /></Reveal>
    </>
  );
}
