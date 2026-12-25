import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Pita from "@/components/ui/Pita";
import Title from "@/components/ui/Title";
import { site, waLink } from "@/lib/data";

export const metadata: Metadata = { title: "Lokasi", description: `Alamat pabrik Besuki: ${site.address}` };

export default function Page() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  const embedMap = `https://www.google.com/maps?q=${encodeURIComponent("Besuki, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah 57352")}&output=embed`;
  const wa = waLink("Halo Besuki, saya ingin menjadwalkan kunjungan ke pabrik di Ampel, Boyolali.");
  return (
    <GsapPageMotion>
      <PageHero title="Lokasi" lead="Pabrik dan dapur kami berada di Besuki, Desa Tanduk, Kecamatan Ampel, Boyolali." bg="amber" pita={["Ampel, Boyolali", "57352", "Jawa Tengah"]} />
      <SectionTabs section="Tentang" current="/tentang/lokasi" />
      <Panel className="bg-mist">
        <div className="relative">
          <iframe
            title="Peta lokasi pabrik CV Besuki Jaya Hanuris Sejahtera, Ampel, Boyolali"
            src={embedMap}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full border-0 md:h-[42rem]"
         />
          <div className="container-site md:pointer-events-none md:absolute md:inset-0 md:flex md:items-center md:justify-end">
            <div className="py-10 md:pointer-events-auto md:w-[27rem] md:rounded-[2rem] md:bg-white md:p-9 md:shadow-[0_28px_50px_-18px_rgb(10_18_48/0.45)]">
              <Title size="xl" className="text-navy">Alamat pabrik</Title>
              <address className="mt-5 text-lg leading-relaxed not-italic text-muted">
                <strong className="block font-extrabold text-navy">{site.name}</strong>
                {site.address}
              </address>
              <p className="mt-5 border-t border-navy/20 pt-5 leading-relaxed text-muted">Ingin melihat dapurnya? Kabari kami lebih dulu lewat WhatsApp supaya ada yang menyambut Anda.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PillButton href={map} variant="cobalt">Buka di peta</PillButton>
                {wa && <PillButton href={wa} variant="outline">Atur kunjungan</PillButton>}
              </div>
            </div>
          </div>
        </div>
      </Panel>
      <Pita seed="lokasi" shape="miring" tone="amber" from="bg-mist" to="bg-cobalt" words={["Kabari dulu lewat WhatsApp", "Besuki RT 02/RW 03", "Desa Tanduk", "Kecamatan Ampel", "Boyolali 57352"]} />
    </GsapPageMotion>
  );
}
