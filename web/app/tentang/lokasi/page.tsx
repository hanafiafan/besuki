import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import SectionTabs from "@/components/ui/SectionTabs";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Lokasi", description: `Alamat dapur Besuki: ${site.address}` };

export default function Page() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <>
      <PageHero title="Lokasi" lead="Dapur Besuki ada di Dukuh Besuki, Kecamatan Ampel, Boyolali." bg="amber" images={["/img/pengiriman.jpg", "/img/dapur.jpg"]} />
      <SectionTabs section="Tentang" current="/tentang/lokasi" />
      <Panel className="bg-mist">
        <div className="grid gap-10 p-8 md:grid-cols-2 md:p-16">
          <div>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Alamat</h2>
            <address className="mt-5 text-xl leading-relaxed not-italic text-muted">{site.name}<br />{site.address}</address>
            <PillButton href={map} variant="cobalt" className="mt-8">Buka di peta</PillButton>
          </div>
          <div>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-navy">Berkunjung</h2>
            <p className="mt-5 text-xl leading-relaxed text-muted">Jika ingin berkunjung ke dapur, hubungi kami lebih dulu agar kami bisa menyiapkan waktunya.</p>
            <PillButton href="/hubungi-kami" variant="outline" className="mt-8">Hubungi kami</PillButton>
          </div>
        </div>
      </Panel>
    </>
  );
}
