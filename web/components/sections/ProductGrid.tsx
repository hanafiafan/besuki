import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/PillButton";
import { productList } from "@/lib/data";

const tones = ["bg-cobalt text-white", "bg-amber text-navy-deep"];
const pill = ["bg-white text-cobalt", "bg-navy-deep text-white"];

// Dua produk membagi layar tepi ke tepi. Sisi yang ditunjuk melebar, seperti kemasan yang ditarik dari rak.
export default function ProductGrid() {
  return (
    <section aria-label="Daftar produk" className="overflow-hidden bg-cream">
      <ul className="flex flex-col md:h-[44rem] md:flex-row">
        {productList.map((p, i) => (
          <li key={p.slug} className="min-w-0 transition-[flex-grow] duration-700 ease-out-expo md:flex-1 md:focus-within:grow-[1.45] md:hover:grow-[1.45]">
            <Link href={`/produk/${p.slug}`} className="group relative flex h-full flex-col overflow-hidden focus-visible:-outline-offset-4">
              <span className="relative block h-80 overflow-hidden sm:h-[28rem] md:absolute md:inset-x-0 md:top-0 md:h-[34rem]">
                <Image src={p.img} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" priority={i === 0} className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105" />
              </span>
              <span className={`serrated-top relative -mt-6 flex flex-1 items-end justify-between gap-5 px-5 pb-8 pt-12 sm:px-8 md:mt-auto md:h-80 md:flex-none md:px-8 md:pb-10 lg:h-72 lg:px-12 ${tones[i % 2]}`}>
                <span className="md:self-start">
                  <span className="display block text-[clamp(3rem,6.4vw,6rem)] leading-[0.86]">{p.name}</span>
                  <span className="mt-4 block max-w-[46ch] leading-relaxed opacity-90 lg:min-w-[18rem]">{p.text}</span>
                </span>
                <span className={`grid size-14 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:-rotate-45 lg:size-20 ${pill[i % 2]}`}><ArrowIcon className="size-6 lg:size-8" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
