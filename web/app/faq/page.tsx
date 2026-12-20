import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import Accordion from "@/components/ui/Accordion";
import CtaPanel from "@/components/ui/CtaPanel";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Title from "@/components/ui/Title";
import { faqs, generalFaqs } from "@/lib/data";

export const metadata: Metadata = { title: "Tanya Jawab", description: "Jawaban untuk pertanyaan umum tentang Besuki, sertifikasi BPOM & Halal, produk, dan maklon." };

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Tanya jawab" lead="Jawaban untuk pertanyaan yang paling sering kami terima seputar produk, legalitas, dan maklon." bg="cobalt" images={["/img/generated/product-abon-sapi.jpg", "/img/generated/packaging-lineup.jpg", "/img/generated/qc-moisture-lab.jpg"]} />
      <SectionTabs section="Kontak & Karir" current="/faq" />
      <Panel sticky className="bg-cream p-6 md:p-14">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div data-g-left className="will-change-transform lg:sticky lg:top-28 lg:self-start">
              <Title size="xl" className="text-navy">Umum</Title>
            </div>
            <div data-g-right className="will-change-transform"><Accordion items={generalFaqs} /></div>
          </div>
          <div className="mt-16 grid gap-8 border-t border-navy/10 pt-14 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div data-g-left className="will-change-transform lg:sticky lg:top-28 lg:self-start">
              <Title size="xl" className="text-navy">Maklon</Title>
            </div>
            <div data-g-right className="will-change-transform"><Accordion items={faqs} /></div>
          </div>
        </div>
      </Panel>
      <CtaPanel title="Belum terjawab?" text="Kirim pertanyaan Anda, tim kami membalas secepatnya." href="/hubungi-kami" label="Hubungi kami" />
    </GsapPageMotion>
  );
}
