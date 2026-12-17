import Image from "next/image";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import { burst } from "@/lib/shapes";

const star = burst();

// Foto "stiker" di sudut: muncul memantul saat digulir, lalu melayang pelan.
function Sticker({ src, className, delay, shape = "square" }: { src: string; className: string; delay: number; shape?: "square" | "burst" }) {
  return (
    <Reveal as="span" variant="pop" delay={delay} className={`absolute hidden md:block ${className}`}>
      <span aria-hidden="true" className={`float relative block size-full overflow-hidden ${shape === "square" ? "rounded-2xl shadow-xl" : "bg-amber"}`} style={{ ...(shape === "burst" ? { clipPath: star } : {}), ["--fd" as string]: `${delay / -300}s` }}>
        <Image src={src} alt="" fill sizes="200px" className="object-cover" />
      </span>
    </Reveal>
  );
}

export default function Manifesto() {
  return (
    <Panel className="bg-navy px-6 py-24 text-center text-white md:px-14 md:py-32">
      <Sticker src="/img/proses.jpg" className="left-[3%] top-[8%] size-44 -rotate-[9deg]" delay={0} />
      <Sticker src="/img/bumbu.jpg" shape="burst" className="bottom-[6%] left-[8%] size-52" delay={200} />
      <Sticker src="/img/bahan.jpg" shape="burst" className="right-[6%] top-[6%] size-48" delay={400} />
      <Sticker src="/img/dapur.jpg" className="bottom-[8%] right-[3%] h-44 w-36 rotate-[10deg]" delay={600} />

      <Reveal as="p" variant="pop" className="relative mx-auto inline-block rounded-full bg-amber px-5 py-2 text-sm font-extrabold text-navy-deep">Cara kami bekerja</Reveal>
      <Reveal as="h2" delay={120} className="display relative mx-auto mt-6 max-w-[11ch] text-[clamp(3.25rem,10vw,9rem)]">Rebus pelan. Suwir searah serat.</Reveal>
      <Reveal as="p" delay={240} className="relative mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85">
        Abon yang enak butuh waktu. Daging direbus sampai empuk, disuwir searah serat, lalu digoreng sambil diaduk sampai kering merata.
      </Reveal>
    </Panel>
  );
}
