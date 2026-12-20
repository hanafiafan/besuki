import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import CtaPanel from "@/components/ui/CtaPanel";
import GsapRailStage from "@/components/ui/GsapRailStage";
import TiltCard from "@/components/ui/TiltCard";
import { stages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Proses Produksi & CCP",
  description: "Enam tahap SOP produksi abon sapi dan abon ayam Besuki dengan 2 Critical Control Point (100°C 6 jam & 140°C 30 menit) hingga uji kadar air.",
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Proses produksi & CCP"
        lead="Enam tahap SOP resmi berstandar CPPOB dengan 2 Critical Control Point (CCP) suhu dan waktu dari sortasi bahan baku hingga uji kadar air."
        bg="brown"
        images={stages.slice(0, 3).map((s) => s.img)}
      />
      <SectionTabs section="Tentang" current="/tentang/proses-produksi" />
      <Panel className="bg-cobalt text-white">
        <GsapRailStage railColor="bg-amber" trackColor="bg-white/15" railLeftClass="left-[6.5rem]">
          <ol className="relative p-6 md:p-14">
            {stages.map((s, i) => (
              <li key={s.title} data-rail-item className="grid items-center gap-8 border-t border-white/20 py-10 will-change-transform first:border-t-0 md:grid-cols-[6rem_1fr_1fr] md:gap-12 md:py-14">
                <span aria-hidden="true" className="display relative grid size-20 place-items-center rounded-full bg-amber text-5xl text-navy-deep shadow-[0_14px_28px_-12px_rgb(10_18_48/0.7)] md:size-24 md:text-6xl">
                  {i + 1}
                </span>
                <div>
                  {"badge" in s && s.badge && (
                    <span className="mb-3 inline-block rounded-full bg-brick px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      {s.badge} · Critical Control Point
                    </span>
                  )}
                  <h2 className="display text-3xl md:text-5xl">{s.title}</h2>
                  <p className="mt-4 max-w-md text-base text-white/90 md:text-lg">{s.text}</p>
                  <ul className="mt-5 space-y-2">{s.points.map((p) => <li key={p} className="flex gap-3 font-semibold"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-amber" />{p}</li>)}</ul>
                </div>
                <TiltCard intensity={4} className="rounded-[1.5rem]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-2xl">
                    <Image src={s.img} alt={s.title} fill sizes="(min-width: 768px) 35vw, 100vw" className="object-cover" />
                  </div>
                </TiltCard>
              </li>
            ))}
          </ol>
        </GsapRailStage>
      </Panel>
      <CtaPanel title="Lihat fasilitas & QC" text="Dapur berstandar CPPOB, uji moisture analyzer, dan pengemasan higienis." href="/tentang/fasilitas" label="Lihat fasilitas" />
    </>
  );
}
