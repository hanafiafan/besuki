import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import QuoteForm from "@/components/forms/QuoteForm";
import { site, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Minta Penawaran Maklon",
  description: "Isi kebutuhan maklon (OEM & White Label) Anda atau konsultasi langsung via WhatsApp dengan tim Besuki.",
};

export default function Page() {
  const wa = waLink("Halo Besuki, saya ingin meminta penawaran kerja sama maklon abon / dendeng.");
  return (
    <GsapPageMotion>
      <PageHero title="Minta penawaran" lead="Isi kebutuhan maklon (OEM / White Label) sebisa Anda, atau konsultasi langsung via WhatsApp." bg="cobalt" images={["/img/generated/maklon-consultation.jpg", "/img/generated/packaging-lineup.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/maklon/penawaran" />
      <Panel className="bg-mist">
        <div className="mx-auto max-w-[1400px] p-6 md:p-14">
          {wa && (
            <div data-g-left className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-white p-5 shadow-sm will-change-transform md:px-7">
              <div>
                <p className="font-extrabold text-navy">Butuh respons lebih cepat dari tim B2B &amp; Maklon?</p>
                <p className="mt-0.5 text-sm text-muted">Hubungi WhatsApp resmi kami di {site.phoneIntl} atau email {site.email}.</p>
              </div>
              <PillButton href={wa} variant="cobalt">Chat WhatsApp</PillButton>
            </div>
          )}
          <div data-g-right className="will-change-transform">
            <QuoteForm />
          </div>
        </div>
      </Panel>
    </GsapPageMotion>
  );
}
