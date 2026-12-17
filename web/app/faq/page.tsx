import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import Accordion from "@/components/ui/Accordion";
import CtaPanel from "@/components/ui/CtaPanel";
import { faqs, generalFaqs } from "@/lib/data";

export const metadata: Metadata = { title: "Tanya Jawab", description: "Jawaban untuk pertanyaan umum tentang Besuki, produk, dan maklon." };

export default function Page() {
  return (
    <>
      <PageHero title="Tanya jawab" lead="Jawaban untuk pertanyaan yang paling sering kami terima." bg="cobalt" images={["/img/generated/product-abon-sapi.jpg", "/img/generated/maklon-packaging.jpg"]} />
      <SectionTabs section="Kontak & Karir" current="/faq" />
      <Panel className="bg-white px-2 md:px-6">
        <h2 className="display mb-6 text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Umum</h2>
        <Accordion items={generalFaqs} />
        <h2 className="display mb-6 mt-14 text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Maklon</h2>
        <Accordion items={faqs} />
      </Panel>
      <CtaPanel title="Belum terjawab?" text="Kirim pertanyaan Anda, tim kami membalas." href="/hubungi-kami" label="Hubungi kami" />
    </>
  );
}
