import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import Accordion from "@/components/ui/Accordion";
import CtaPanel from "@/components/ui/CtaPanel";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import Title from "@/components/ui/Title";
import { getCmsContent } from "@/lib/cms";

export const metadata: Metadata = { title: "Tanya Jawab", description: "Jawaban untuk pertanyaan umum tentang Besuki, sertifikasi BPOM & Halal, produk, dan maklon." };

export default async function Page() {
  const { faqs, generalFaqs } = await getCmsContent();
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...generalFaqs, ...faqs].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <GsapPageMotion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <PageHero title="Tanya jawab" lead="Jawaban untuk pertanyaan yang paling sering kami terima seputar produk, legalitas, dan maklon." bg="cobalt" pita={["Halal?", "MOQ?", "Bisa kunjungan?", "Bisa sampel?"]} />
      <SectionTabs section="Kontak & Karier" current="/faq" />
      <Panel sticky className="bg-cream py-12 md:py-16">
        <div className="container-site">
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
      <Pita seed="faq" shape="gelombang" tone="brick" from="bg-cream" to="bg-amber" words={["Halal?", "Ada BPOM?", "Minimal pesan berapa?", "Bisa minta sampel?", "Boleh berkunjung?", "Bisa pakai merek sendiri?"]} />
      <CtaPanel title="Belum terjawab?" text="Kirim pertanyaan Anda, tim kami membalas secepatnya." href="/hubungi-kami" label="Hubungi kami" />
    </GsapPageMotion>
  );
}
