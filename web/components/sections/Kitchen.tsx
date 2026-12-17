import Image from "next/image";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import { kitchen } from "@/lib/data";

export default function Kitchen() {
  return (
    <Panel className="bg-amber px-6 py-16 text-navy-deep md:px-14 md:py-24">
      <Reveal as="h2" className="display mx-auto max-w-[18ch] text-center text-[clamp(2.75rem,6vw,5.5rem)]">Semua dikerjakan di satu dapur</Reveal>
      <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {kitchen.map((k, i) => (
          <Reveal as="li" key={k.label} variant="pop" delay={i * 110} className="group text-center">
            <span className="relative mx-auto block aspect-square w-full max-w-40 overflow-hidden rounded-full border-4 border-navy-deep bg-white transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:-rotate-6">
              <Image src={k.img} alt="" fill sizes="160px" className="object-cover" />
            </span>
            <span className="mt-4 block text-sm font-extrabold uppercase tracking-wide">{k.label}</span>
          </Reveal>
        ))}
      </ul>
    </Panel>
  );
}
