import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import CtaPanel from "@/components/ui/CtaPanel";
import { packagingInfo } from "@/lib/data";

export const metadata: Metadata = { title: "Kemasan", description: "Pilihan kemasan produk Besuki: pouch, toples, sachet, dan curah PP 1 kg." };

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Kemasan" lead="Pilihan kemasan ritel maupun curah untuk merek kami dan mitra maklon." images={packagingInfo.map((p) => p.img)} />
      <SectionTabs section="Produk" current="/produk/kemasan" />
      {/* Satu kemasan satu pita warna; namanya melintas raksasa di belakangnya. */}
      <ul>
        {packagingInfo.map((p, i) => (
          <li key={p.name} className={`relative overflow-hidden ${["bg-mist text-navy", "bg-amber text-navy-deep", "bg-cream text-navy"][i]}`}>
            <span aria-hidden="true" data-g-slide={[14, -14, 14][i]} className={`display pointer-events-none absolute left-1/2 top-1/2 -ml-[50vw] w-screen -translate-y-1/2 text-center text-[34vw] leading-[0.8] md:text-[27vw] ${["text-white", "text-amber-soft", "text-white"][i]}`}>{p.name.split(" ")[0]}</span>
            <div className="container-site relative grid items-center gap-x-10 py-10 md:min-h-[36rem] md:grid-cols-2">
              <span className={`relative mx-auto block aspect-square w-full max-w-[32rem] ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={p.img} alt={`Kemasan ${p.name}`} fill sizes="(min-width: 768px) 32rem, 100vw" className="object-cover mix-blend-multiply brightness-[1.14] [mask:radial-gradient(closest-side,#000_84%,#0000)]" />
              </span>
              <div className={`max-w-lg ${i % 2 ? "md:justify-self-end" : ""}`}>
                <h2 className="text-2xl font-extrabold md:text-4xl">{p.name}</h2>
                <p className="mt-3 text-lg leading-relaxed md:text-xl">{p.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Pita seed="kemasan" shape="miring" tone="cobalt" from="bg-cream" to="bg-amber" words={["100 g", "250 g", "Curah PP 1 kg", "Pouch", "Toples", "Sachet", "Disegel rapat"]} />
      <CtaPanel title="Kemasan dengan merek Anda" text="Pilih kemasannya, kami yang memproduksi isinya." href="/maklon/penawaran" label="Minta penawaran" />
    </GsapPageMotion>
  );
}
