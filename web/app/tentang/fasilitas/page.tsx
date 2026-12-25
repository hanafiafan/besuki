import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import CtaPanel from "@/components/ui/CtaPanel";
import Pita from "@/components/ui/Pita";
import Title from "@/components/ui/Title";
import { facilities } from "@/lib/data";

export const metadata: Metadata = { title: "Fasilitas & QC", description: "Dapur CPPOB, laboratorium QC moisture analyzer, area pengemasan, dan gudang pengiriman Besuki di Boyolali." };

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Fasilitas & QC" lead="Dapur berstandar CPPOB, uji kadar air moisture analyzer, pengemasan higienis, dan gudang FIFO/FEFO di Besuki." bg="navy" photo="/img/generated/factory-hygienic.jpg" />
      <SectionTabs section="Tentang" current="/tentang/fasilitas" />
      {/* Ruang demi ruang: tiap foto memenuhi layar, diam sejenak supaya terbaca, lalu ditutup ruang berikutnya. */}
      <ul>
        {facilities.map((f, i) => (
          <li key={f.title} className="relative overflow-hidden bg-navy-deep md:sticky md:top-0 md:h-[100svh] md:min-h-[38rem] md:not-last:mb-[45svh]">
            <div className="relative h-72 overflow-hidden sm:h-96 md:absolute md:inset-0 md:h-auto">
              <Image data-g-zoom src={f.img} alt={f.title} fill sizes="100vw" className="object-cover will-change-transform" />
            </div>
            <div className={`serrated-top relative -mt-6 px-5 pb-10 pt-14 sm:px-8 md:absolute md:bottom-0 md:mt-0 md:w-[min(38rem,54%)] md:px-12 md:pb-12 md:pt-16 ${["bg-cream text-navy md:left-0", "bg-cobalt text-white md:right-0 md:pr-28", "bg-amber text-navy-deep md:left-0"][i]}`}>
              <Title>{f.title}</Title>
              <p className="mt-4 text-base leading-relaxed opacity-90 md:text-lg">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <Pita seed="fasilitas" shape="miring" tone="brick" from="bg-mist" to="bg-navy" words={["Ketel stainless food-grade", "Moisture analyzer", "Continuous band sealer", "APD lengkap", "FIFO/FEFO", "CPPOB"]} />
      <CtaPanel bg="navy" title="Ingin berkunjung?" text="Hubungi kami lebih dulu agar kami bisa menyiapkan waktunya." href="/hubungi-kami" label="Hubungi kami" />
    </GsapPageMotion>
  );
}
