import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import CtaPanel from "@/components/ui/CtaPanel";
import { packagingInfo } from "@/lib/data";

export const metadata: Metadata = { title: "Kemasan", description: "Pilihan kemasan produk Besuki: pouch, toples, sachet, dan curah PP 1 kg." };

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Kemasan" lead="Pilihan kemasan ritel maupun curah untuk merek kami dan mitra maklon." images={packagingInfo.map((p) => p.img)} />
      <SectionTabs section="Produk" current="/produk/kemasan" />
      <section className="overflow-hidden bg-cream px-4 py-10 md:px-12 md:py-14">
        <ul data-g-fan className="mx-auto grid max-w-[1400px] gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {packagingInfo.map((p, i) => (
            <li key={p.name} data-g-card className={`will-change-transform ${i === packagingInfo.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <TiltCard className="h-full rounded-[2rem]">
                <div className={`group h-full rounded-[2rem] border border-navy/10 p-4 ${["bg-mist", "bg-amber-soft/50", "bg-mist"][i]}`}>
                  <span className="relative block aspect-square overflow-hidden rounded-[1.5rem] bg-white">
                    <Image src={p.img} alt={`Kemasan ${p.name}`} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:-rotate-3 group-hover:scale-110" />
                  </span>
                  <h2 className="display mt-5 px-3 text-3xl sm:text-4xl">{p.name}</h2>
                  <p className="mt-2 px-3 pb-3 text-base text-muted sm:text-lg">{p.text}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>
      <CtaPanel title="Kemasan dengan merek Anda" text="Pilih kemasannya, kami yang memproduksi isinya." href="/maklon/penawaran" label="Minta penawaran" />
    </GsapPageMotion>
  );
}
