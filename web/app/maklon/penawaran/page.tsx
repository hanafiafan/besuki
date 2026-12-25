import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/ui/PageHero";
import Pita from "@/components/ui/Pita";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import QuoteForm, { QuoteFormFromLink } from "@/components/forms/QuoteForm";
import { site, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Minta Penawaran Maklon",
  description: "Isi kebutuhan maklon (OEM & White Label) Anda atau konsultasi langsung via WhatsApp dengan tim Besuki.",
};

export default function Page() {
  const wa = waLink("Halo Besuki, saya ingin meminta penawaran kerja sama maklon abon.");
  return (
    <GsapPageMotion>
      <PageHero title="Minta penawaran" lead="Isi kebutuhan maklon (OEM / White Label) sebisa Anda, atau konsultasi langsung via WhatsApp." bg="cobalt" pita={["Produk", "Kemasan", "Jumlah", "Merek Anda"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/penawaran" />
      <Panel className="bg-mist">
        <div className="container-site py-12 md:py-16">
          {wa && (
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-navy pb-8">
              <div>
                <p className="font-extrabold text-navy">Butuh respons lebih cepat dari tim B2B &amp; Maklon?</p>
                <p className="mt-0.5 text-sm text-muted">Hubungi WhatsApp resmi kami di {site.phoneIntl} atau email {site.email}.</p>
              </div>
              <PillButton href={wa} variant="cobalt">Chat WhatsApp</PillButton>
            </div>
          )}
          <Suspense fallback={<QuoteForm />}><QuoteFormFromLink /></Suspense>
        </div>
      </Panel>
      <Pita seed="penawaran" shape="miring" tone="amber" from="bg-mist" to="bg-cobalt" words={["Mulai dari sampel", "MOQ fleksibel", "Formula dirahasiakan", "Pouch, toples, sachet", "Curah PP 1 kg"]} />
    </GsapPageMotion>
  );
}
