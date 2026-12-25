import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import ContactForm from "@/components/forms/ContactForm";
import Title from "@/components/ui/Title";

const needs = ["Kota atau wilayah pemasaran Anda", "Jenis usaha: toko, reseller, pusat oleh-oleh, grosir, atau katering", "Varian produk & perkiraan volume yang diminati"];

export const metadata: Metadata = { title: "Mitra Distribusi", description: "Jual produk Besuki di wilayah Anda. Ceritakan usaha Anda kepada kami." };

export default function Page() {
  return (
    <GsapPageMotion>
      <PageHero title="Mitra distribusi" lead="Ingin menjual abon Besuki di wilayah Anda? Ceritakan usaha Anda kepada tim kami." bg="amber" images={["/img/generated/news-distribution.jpg", "/img/generated/packaging-lineup.jpg", "/img/generated/maklon-consultation.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/mitra-distribusi" />
      <Panel sticky className="bg-mist">
        <div className="mx-auto grid max-w-[1400px] gap-10 p-6 md:p-12 lg:grid-cols-[1fr_1.3fr] lg:gap-12 lg:p-14">
          <div data-g-left className="min-w-0 will-change-transform lg:sticky lg:top-28 lg:self-start">
            <Title size="xl" className="text-navy">Yang kami perlu tahu</Title>
            <ol data-g-stagger className="mt-8 border-t-2 border-navy">
              {needs.map((n, i) => (
                <li key={n} data-g-item className="flex items-baseline gap-4 border-b border-navy/15 py-4 text-lg text-navy will-change-transform md:text-xl">
                  <span className="display text-2xl text-brick">0{i + 1}</span>
                  <span>{n}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted">Tim kami akan menghubungi Anda untuk membahas syarat distribusi, dukungan materi, dan penawaran harga mitra.</p>
          </div>
          <div data-g-right className="min-w-0 will-change-transform">
            <ContactForm defaultSubject="Kerja sama distribusi" />
          </div>
        </div>
      </Panel>
    </GsapPageMotion>
  );
}
