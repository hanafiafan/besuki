import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import CtaPanel from "@/components/ui/CtaPanel";
import Reveal from "@/components/ui/Reveal";
import { stages } from "@/lib/data";

export const metadata: Metadata = { title: "Proses Produksi", description: "Empat tahap pembuatan abon dan dendeng Besuki, dari rebusan sampai kemasan." };

export default function Page() {
  return (
    <>
      <PageHero title="Proses produksi" lead="Empat tahap dari rebusan sampai kemasan, dikerjakan di satu dapur." bg="brown" images={stages.map((s) => s.img)} />
      <SectionTabs section="Tentang" current="/tentang/proses-produksi" />
      <Panel className="bg-cobalt text-white">
        <ol className="p-6 md:p-14">
          {stages.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid items-center gap-8 border-t border-white/30 py-10 first:border-t-0 md:grid-cols-[8rem_1fr_1fr] md:gap-12">
              <span className="display text-[6rem] leading-none text-amber md:text-[8rem]" aria-hidden="true">{i + 1}</span>
              <div>
                <h2 className="display text-4xl md:text-5xl">{s.title}</h2>
                <p className="mt-4 max-w-md text-lg text-white/90">{s.text}</p>
                <ul className="mt-5 space-y-2">{s.points.map((p) => <li key={p} className="flex gap-3 font-semibold"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-amber" />{p}</li>)}</ul>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]"><Image src={s.img} alt={s.title} fill sizes="(min-width: 768px) 35vw, 100vw" className="object-cover" /></div>
            </Reveal>
          ))}
        </ol>
      </Panel>
      <CtaPanel title="Lihat dapurnya" text="Fasilitas tempat semua tahap ini dikerjakan." href="/tentang/fasilitas" label="Lihat fasilitas" />
    </>
  );
}
