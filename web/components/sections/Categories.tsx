import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import { categories } from "@/lib/data";

export default function Categories() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-8">
      {categories.map((c, i) => (
        <Reveal as="li" key={c.label} delay={i * 90}>
          <Link href={c.href} className="group flex items-center gap-3 rounded-2xl bg-mist p-3 pr-4 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-soft md:gap-5">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-12 group-hover:scale-110 md:size-16">
              <Image src={c.img} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <span className="display flex-1 text-xl md:text-2xl">{c.label}</span>
            <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
