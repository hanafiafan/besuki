import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import TiltCard from "@/components/ui/TiltCard";
import { productList } from "@/lib/data";

// Tiap produk mendapat warna panelnya sendiri, masuk bergaya kipas (fan) mengikuti scroll.
const tones = ["bg-cobalt text-white", "bg-amber text-navy-deep", "bg-brown text-white"];
const pill = ["bg-white text-cobalt", "bg-navy-deep text-white", "bg-white text-brown"];

export default function ProductGrid() {
  return (
    <GsapPageMotion>
      <section className="overflow-hidden bg-cream px-4 py-10 md:px-12 md:py-14">
        <ul data-g-fan className="mx-auto grid max-w-[1400px] gap-5 md:grid-cols-3 md:gap-7">
          {productList.map((p, i) => (
            <li key={p.slug} data-g-card className="will-change-transform">
              <TiltCard className="h-full rounded-[2rem] md:rounded-[2.5rem]">
                <Link href={`/produk/${p.slug}`} data-cursor="LIHAT" className={`group flex h-full flex-col rounded-[2rem] p-4 transition-transform duration-500 ease-out-expo hover:-translate-y-2 md:rounded-[2.5rem] md:p-5 ${tones[i % 3]}`}>
                  <span className="relative block aspect-square overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
                    <Image src={p.img} alt={p.name} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-2" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-deep">{p.group}</span>
                  </span>
                  <span className="flex flex-1 items-end justify-between gap-4 px-2 pb-2 pt-6">
                    <span>
                      <span className="display block text-3xl sm:text-4xl md:text-5xl">{p.name}</span>
                      <span className="mt-2 block text-sm opacity-85 sm:text-base">{p.text}</span>
                    </span>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-45 ${pill[i % 3]}`}><ArrowIcon /></span>
                  </span>
                </Link>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>
    </GsapPageMotion>
  );
}
