import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapRailStage from "@/components/ui/GsapRailStage";
import TiltCard from "@/components/ui/TiltCard";
import CtaPanel from "@/components/ui/CtaPanel";
import { stepDetails } from "@/lib/data";

export const metadata: Metadata = {
  title: "Alur Kerja Sama Maklon (8 Tahap)",
  description: "Delapan tahap kerja sama maklon Besuki: Consult, Develop, Sample, Approval, Produce, QC, Packing, dan Delivery.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Alur kerja sama" lead="Delapan tahap terstruktur dari konsultasi dan pengembangan resep hingga QC dan pengiriman tepat waktu." bg="navy" images={["/img/generated/maklon-consultation.jpg", "/img/generated/packaging-lineup.jpg", "/img/generated/qc-moisture-lab.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/alur-kerja" />
      <Panel className="bg-amber text-navy-deep">
        <GsapRailStage railColor="bg-navy-deep" trackColor="bg-navy-deep/15" railLeftClass="left-[7.75rem]">
          <ol className="relative grid gap-5 p-6 md:p-14">
            {stepDetails.map((s, i) => (
              <li key={s.code} data-rail-item className="will-change-transform">
                <TiltCard intensity={3} className="rounded-[2rem]">
                  <div className="grid gap-6 rounded-[2rem] bg-white p-6 shadow-[0_18px_36px_-24px_rgb(10_18_48/0.6)] md:grid-cols-[7rem_1fr_1fr_1fr] md:items-start md:p-9">
                    <span className="display grid size-16 place-items-center rounded-full bg-brick text-4xl text-white">{i + 1}</span>
                    <div className="md:pt-1">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-brick">{s.code}</span>
                      <h2 className="display mt-1 text-3xl md:text-4xl">{s.title}</h2>
                    </div>
                    <div><p className="font-extrabold text-cobalt">Yang Anda lakukan</p><p className="mt-2 text-base text-muted md:text-lg">{s.you}</p></div>
                    <div><p className="font-extrabold text-brick">Yang kami lakukan</p><p className="mt-2 text-base text-muted md:text-lg">{s.we}</p></div>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ol>
        </GsapRailStage>
      </Panel>
      <CtaPanel bg="navy" title="Siap memulai?" text="Isi kebutuhan Anda, kami balas dengan penawaran." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
