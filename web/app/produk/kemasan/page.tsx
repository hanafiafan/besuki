import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import Reveal from "@/components/ui/Reveal";
import CtaPanel from "@/components/ui/CtaPanel";
import { packagingInfo } from "@/lib/data";

export const metadata: Metadata = { title: "Kemasan", description: "Pilihan kemasan produk Besuki: pouch, toples, dan sachet." };

export default function Page() {
  return (
    <>
      <PageHero title="Kemasan" lead="Tiga pilihan kemasan untuk abon dan dendeng Besuki." images={packagingInfo.map((p) => p.img)} />
      <SectionTabs section="Produk" current="/produk/kemasan" />
      <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
        {packagingInfo.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 110} className="rounded-[2rem] bg-mist p-4">
            <span className="relative block aspect-square overflow-hidden rounded-[1.5rem] bg-white"><Image src={p.img} alt={`Kemasan ${p.name}`} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" /></span>
            <h2 className="display mt-5 px-3 text-4xl">{p.name}</h2>
            <p className="mt-2 px-3 pb-3 text-lg text-muted">{p.text}</p>
          </Reveal>
        ))}
      </ul>
      <CtaPanel title="Kemasan dengan merek Anda" text="Pilih kemasannya, kami yang memproduksi isinya." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
