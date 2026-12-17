import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import Reveal from "@/components/ui/Reveal";
import CtaPanel from "@/components/ui/CtaPanel";
import { stepDetails } from "@/lib/data";

export const metadata: Metadata = { title: "Alur Kerja Sama Maklon", description: "Empat tahap kerja sama maklon Besuki: konsultasi, sampel, produksi, pengiriman." };

export default function Page() {
  return (
    <>
      <PageHero title="Alur kerja sama" lead="Empat tahap, dan di tiap tahap jelas siapa mengerjakan apa." bg="navy" images={["/img/maklon.jpg", "/img/kemasan-1.jpg", "/img/pengiriman.jpg", "/img/dapur.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/alur-kerja" />
      <Panel className="bg-amber text-navy-deep">
        <ol className="grid gap-5 p-6 md:p-14">
          {stepDetails.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid gap-6 rounded-[2rem] bg-white p-7 md:grid-cols-[7rem_1fr_1fr_1fr] md:items-start md:p-9">
              <span className="display text-7xl text-brick">{i + 1}</span>
              <h2 className="display text-4xl md:pt-3">{s.title}</h2>
              <div><p className="font-extrabold text-cobalt">Yang Anda lakukan</p><p className="mt-2 text-lg text-muted">{s.you}</p></div>
              <div><p className="font-extrabold text-brick">Yang kami lakukan</p><p className="mt-2 text-lg text-muted">{s.we}</p></div>
            </Reveal>
          ))}
        </ol>
      </Panel>
      <CtaPanel bg="navy" title="Siap memulai?" text="Isi kebutuhan Anda, kami balas dengan penawaran." href="/maklon/penawaran" label="Minta penawaran" />
    </>
  );
}
