import { Suspense } from "react";
import type { Metadata } from "next";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import ContactForm from "@/components/forms/ContactForm";
import { site, subjects, waLink } from "@/lib/data";

export const metadata: Metadata = { title: "Hubungi kami", description: "Hubungi Besuki untuk pertanyaan produk, maklon, atau kerja sama." };

type Props = { searchParams: Promise<{ subjek?: string; produk?: string }> };

async function ContactSection({ searchParams }: Props) {
  const q = await searchParams;
  const subject = subjects.includes(q.subjek ?? "") ? q.subjek! : "";
  const note = q.produk ? `Saya ingin bertanya tentang ${q.produk.replace(/-/g, " ")}.\n` : "";

  return <ContactForm defaultSubject={subject} note={note} />;
}

export default function ContactPage({ searchParams }: Props) {
  const wa = waLink("Halo Besuki, saya ingin bertanya.");

  return (
    <>
      <PageHero title="Hubungi Besuki" lead="Tanya produk, rencanakan maklon, atau ajak kami bekerja sama." bg="amber" images={["/img/generated/news-distribution.jpg", "/img/generated/maklon-packaging.jpg"]} />
      <SectionTabs section="Kontak & Karir" current="/hubungi-kami" />
      <Panel className="bg-mist">
        <div className="grid gap-12 p-6 md:grid-cols-[1fr_1.3fr] md:p-14">
          <div>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Alamat dapur</h2>
            <address className="mt-5 text-xl leading-relaxed not-italic text-muted">{site.name}<br />{site.address}</address>
            {wa && <PillButton href={wa} variant="cobalt" className="mt-8">Chat WhatsApp</PillButton>}
          </div>
          <Suspense fallback={<div className="min-h-[24rem] rounded-[2rem] bg-white p-8" />}>
            <ContactSection searchParams={searchParams} />
          </Suspense>
        </div>
      </Panel>
    </>
  );
}
