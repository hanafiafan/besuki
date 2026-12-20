import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import CtaPanel from "@/components/ui/CtaPanel";
import Title from "@/components/ui/Title";
import { facilities } from "@/lib/data";

export const metadata: Metadata = { title: "Fasilitas & QC", description: "Dapur CPPOB, laboratorium QC moisture analyzer, area pengemasan, dan gudang pengiriman Besuki di Boyolali." };

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Fasilitas & QC" lead="Dapur berstandar CPPOB, uji kadar air moisture analyzer, pengemasan higienis, dan gudang FIFO/FEFO di Dukuh Besuki." bg="navy" images={facilities.map((f) => f.img)} />
      <SectionTabs section="Tentang" current="/tentang/fasilitas" />
      <ul className="grid">
        {facilities.map((f, i) => (
          <li key={f.title} className={`grid overflow-hidden md:grid-cols-2 ${["bg-mist", "bg-cream", "bg-mist"][i]} ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div data-g-portal className="relative min-h-72 overflow-hidden will-change-[clip-path] md:min-h-[30rem]">
              <Image data-g-img src={f.img} alt={f.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover will-change-transform" />
            </div>
            <div data-g-right={i % 2 === 0 ? "" : undefined} data-g-left={i % 2 === 1 ? "" : undefined} className="flex flex-col justify-center p-8 will-change-transform md:p-14">
              <span className="display mb-3 text-lg text-brick">0{i + 1} / 0{facilities.length}</span>
              <Title className="text-navy">{f.title}</Title>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg md:text-xl">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <CtaPanel bg="navy" title="Ingin berkunjung?" text="Hubungi kami lebih dulu agar kami bisa menyiapkan waktunya." href="/hubungi-kami" label="Hubungi kami" />
    </GsapPageMotion>
  );
}
