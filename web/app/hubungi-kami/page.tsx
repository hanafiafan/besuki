import { Suspense } from "react";
import type { Metadata } from "next";
import SectionTabs from "@/components/ui/SectionTabs";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import Title from "@/components/ui/Title";
import ContactForm from "@/components/forms/ContactForm";
import { site, subjects, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hubungi kami",
  description: `Hubungi ${site.name} via WhatsApp ${site.phoneDisplay}, email ${site.email}, atau kunjungi pabrik kami di Ampel, Boyolali.`,
};

type Props = { searchParams: Promise<{ subjek?: string; produk?: string }> };

async function ContactSection({ searchParams }: Props) {
  const q = await searchParams;
  const subject = subjects.includes(q.subjek ?? "") ? q.subjek! : "";
  const note = q.produk ? `Saya ingin bertanya tentang ${q.produk.replace(/-/g, " ")}.\n` : "";

  return <ContactForm defaultSubject={subject} note={note} />;
}

export default function ContactPage({ searchParams }: Props) {
  const wa = waLink("Halo Besuki, saya ingin bertanya mengenai produk / layanan maklon.");

  return (
    <GsapPageMotion>
      <PageHero title="Hubungi Besuki" lead="Tanya produk, rencanakan maklon (OEM & White Label), atau ajak kami bekerja sama distribusi." bg="amber" pita={["WhatsApp", "Email", "Kunjungan", "Halo Besuki"]} />
      <SectionTabs section="Kontak & Karier" current="/hubungi-kami" />
      <Panel sticky className="bg-mist">
        <div className="container-site grid gap-12 py-12 md:grid-cols-[1fr_1.3fr] md:py-16">
          <div data-g-left className="will-change-transform md:sticky md:top-28 md:self-start">
            <Title size="xl" className="text-navy">Kontak resmi</Title>
            <address className="mt-6 border-t-2 border-navy pt-5 text-lg leading-relaxed not-italic text-muted md:text-xl">
              <strong className="block font-extrabold text-navy">{site.name}</strong>
              {site.address}
            </address>

            <dl className="mt-6 space-y-3 border-t border-navy/15 pt-5 text-base">
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-wider text-cobalt">WhatsApp</dt>
                <dd className="mt-0.5 font-bold text-navy">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-cobalt">{site.phoneIntl}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-wider text-cobalt">Email Resmi</dt>
                <dd className="mt-0.5 font-bold text-navy">
                  <a href={`mailto:${site.email}`} className="block py-0.5 hover:text-cobalt">{site.email}</a>
                  <a href={`mailto:${site.altEmail}`} className="block py-0.5 font-semibold text-muted hover:text-cobalt">{site.altEmail}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-wider text-cobalt">Media Sosial</dt>
                <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 font-bold text-navy">
                  <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-cobalt">Instagram {site.socials.instagram.handle}</a>
                  <a href={site.socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="hover:text-cobalt">TikTok {site.socials.tiktok.handle}</a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              {wa && <PillButton href={wa} variant="cobalt">Chat WhatsApp</PillButton>}
              <PillButton href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} variant="outline">Buka di peta</PillButton>
            </div>
            <p className="mt-8 max-w-sm text-muted">Ingin berkunjung ke pabrik di Boyolali? Kabari kami lebih dulu lewat WhatsApp atau formulir ini agar tim kami bisa menyiapkan waktunya.</p>
          </div>
          <div data-g-right className="will-change-transform">
            <Suspense fallback={<div className="min-h-[24rem] rounded-[2rem] bg-white p-8" />}>
              <ContactSection searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </Panel>
      <Pita seed="kontak" shape="gelombang" tone="amber" from="bg-mist" to="bg-cobalt" words={["Halo Besuki", "Tanya produk", "Rencanakan maklon", "Atur kunjungan", "0851-2466-9498"]} />
    </GsapPageMotion>
  );
}
