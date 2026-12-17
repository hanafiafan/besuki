import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import SectionTabs from "@/components/ui/SectionTabs";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = { title: "Mitra Distribusi", description: "Jual produk Besuki di wilayah Anda. Ceritakan usaha Anda kepada kami." };

export default function Page() {
  return (
    <>
      <PageHero title="Mitra distribusi" lead="Ingin menjual abon dan dendeng Besuki di wilayah Anda? Ceritakan usaha Anda." bg="amber" images={["/img/pengiriman.jpg", "/img/produk-2.jpg"]} />
      <SectionTabs section="Maklon & Mitra" current="/mitra-distribusi" />
      <Panel className="bg-mist">
        <div className="grid gap-12 p-6 md:grid-cols-[1fr_1.3fr] md:p-14">
          <div>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Yang kami perlu tahu</h2>
            <ul className="mt-6 space-y-3 text-xl text-muted">
              <li>Kota atau wilayah Anda</li><li>Jenis usaha: toko, reseller, oleh-oleh, atau katering</li><li>Produk yang diminati</li>
            </ul>
            <p className="mt-6 text-muted">Tim kami akan menghubungi Anda untuk membahas kerja sama.</p>
          </div>
          <ContactForm defaultSubject="Kerja sama distribusi" />
        </div>
      </Panel>
    </>
  );
}
