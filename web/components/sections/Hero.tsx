import Image from "next/image";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import { heroFacts } from "@/lib/data";

const tiles = [
  "/img/generated/product-abon-sapi.jpg",
  "/img/generated/product-abon-ayam.jpg",
  "/img/generated/product-dendeng.jpg",
  "/img/generated/maklon-packaging.jpg",
  "/img/generated/factory-hygienic.jpg",
  "/img/generated/csr-spices.jpg",
  "/img/generated/product-dendeng.jpg",
  "/img/generated/product-abon-sapi.jpg",
  "/img/generated/news-distribution.jpg",
];

export default function Hero() {
  return (
    <Panel className="flex min-h-[42rem] flex-col justify-end bg-cobalt text-white md:min-h-[48rem]">
      {/* Foto produk & fasilitas disusun miring melewati tepi panel */}
      <div aria-hidden="true" className="rise absolute -right-[20%] -top-[4%] w-[98%] -rotate-[12deg] md:-right-[6%] md:-top-[6%] md:w-[60%]">
        <div className="grid grid-cols-3 gap-3 md:gap-5 [&>*:nth-child(3n+2)]:-translate-y-10 md:[&>*:nth-child(3n+2)]:-translate-y-14">
          {tiles.map((src, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-[1.25rem] shadow-[0_24px_40px_-16px_rgb(10_18_48/0.6)] md:rounded-[1.5rem]">
              <Image src={src} alt="" fill sizes="(max-width: 768px) 34vw, 20vw" priority={i < 3} className="object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-cobalt via-cobalt/85 to-cobalt/20 md:hidden" aria-hidden="true" />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-cobalt)_14%,var(--color-cobalt)_36%,transparent_64%)] md:block" aria-hidden="true" />

      {/* Label miring maklon */}
      <div aria-hidden="true" className="rise rise-3 absolute left-[48%] top-[18%] hidden -rotate-[10deg] rounded-2xl bg-white px-6 py-5 text-navy shadow-2xl lg:block">
        <span className="absolute left-1/2 top-2.5 size-2.5 -translate-x-1/2 rounded-full bg-cobalt" />
        <span className="display mt-2.5 block text-3xl">Terima<br />pesanan<br />maklon</span>
      </div>

      <div className="relative z-10 p-6 pt-32 md:p-14 md:pt-40">
        <h1 className="display rise max-w-[11ch] text-[clamp(2.85rem,7.2vw,6.75rem)]">Abon dari dapur Dukuh Besuki.</h1>
        <p className="rise rise-2 mt-5 max-w-md text-base leading-relaxed text-white/90 md:text-lg">
          Abon sapi, abon ayam, dan dendeng dari Ampel, Boyolali. Untuk merek kami, atau merek Anda.
        </p>
        <dl className="rise rise-2 mt-7 flex flex-wrap gap-x-8 gap-y-4 md:gap-x-10">
          {heroFacts.map((f) => (
            <div key={f.value}>
              <dt className="display text-3xl md:text-4xl">{f.value}</dt>
              <dd className="mt-1 text-xs font-bold uppercase tracking-wide text-white/80 md:text-sm">{f.label}</dd>
            </div>
          ))}
        </dl>
        <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3 md:mt-9">
          <PillButton href="/produk" variant="white">Lihat produk</PillButton>
          <PillButton href="/maklon" variant="amber">Layanan maklon</PillButton>
        </div>
      </div>
    </Panel>
  );
}
