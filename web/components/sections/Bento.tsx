import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";

const circle = "grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1 sm:size-12";

function BarTile({ href, title, img, pos, delay }: { href: string; title: string; img: string; pos: string; delay: number }) {
  return (
    <Reveal variant="right" delay={delay} className="flex flex-1 flex-col">
      <Link href={href} className="group flex flex-1 flex-col overflow-hidden rounded-[1.75rem] bg-mist md:rounded-[2.25rem]">
        <span className="relative block min-h-52 flex-1 overflow-hidden sm:min-h-60">
          <Image src={img} alt={title} fill sizes="(min-width: 768px) 45vw, 100vw" className={`object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 ${pos}`} />
        </span>
        <span className="flex items-center justify-between px-6 py-4 md:px-8">
          <span className="display text-2xl sm:text-3xl">{title}</span>
          <span className={`${circle} border border-ink/10`}><ArrowIcon /></span>
        </span>
      </Link>
    </Reveal>
  );
}

export default function Bento() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-7">
      <Reveal variant="left" className="flex">
        <Link href="/produk" className="group relative min-h-[24rem] flex-1 overflow-hidden rounded-[1.75rem] md:min-h-[44rem] md:rounded-[2.25rem]">
          <Image src="/img/generated/product-abon-sapi.jpg" alt="Abon sapi serat panjang Besuki" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-navy-deep/85 to-transparent p-6 pt-20 text-white md:p-9 md:pt-28">
            <span className="display text-3xl sm:text-4xl md:text-5xl">Lihat semua produk</span>
            <span className={circle}><ArrowIcon /></span>
          </span>
        </Link>
      </Reveal>
      <div className="flex flex-col gap-4 md:gap-7">
        <BarTile href="/tentang" title="Cerita & Tata Kelola" img="/img/generated/factory-hygienic.jpg" pos="object-center" delay={0} />
        <BarTile href="/karier" title="Karier di Besuki" img="/img/generated/qc-team.jpg" pos="object-center" delay={140} />
      </div>
    </div>
  );
}
