import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import SectionTabs from "@/components/ui/SectionTabs";
import GsapPageMotion from "@/components/ui/GsapPageMotion";
import Title from "@/components/ui/Title";
import { site, waLink } from "@/lib/data";

export const metadata: Metadata = { title: "Lokasi", description: `Alamat pabrik Besuki: ${site.address}` };

export default function Page() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  const embedMap = `https://www.google.com/maps?q=${encodeURIComponent("Besuki, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah 57352")}&output=embed`;
  const wa = waLink("Halo Besuki, saya ingin menjadwalkan kunjungan ke pabrik di Ampel, Boyolali.");
  return (
    <GsapPageMotion>
      <PageHero title="Lokasi" lead="Pabrik dan dapur Besuki berada di Besuki, Desa Tanduk, Kecamatan Ampel, Boyolali." bg="amber" images={["/img/generated/news-distribution.jpg", "/img/generated/heritage-braising.jpg", "/img/generated/factory-hygienic.jpg"]} />
      <SectionTabs section="Tentang" current="/tentang/lokasi" />
      <Panel className="bg-mist">
        <div className="container-site grid gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div data-g-left className="min-w-0 will-change-transform">
            <Title size="xl" className="text-navy">Alamat pabrik</Title>
            <address className="mt-6 border-t-2 border-navy pt-5 text-lg leading-relaxed not-italic text-muted md:text-xl">
              <strong className="block font-extrabold text-navy">{site.name}</strong>
              {site.address}
            </address>
            <div className="mt-5 space-y-1.5 break-words text-base text-muted">
              <p><strong className="text-navy">WhatsApp:</strong> <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-cobalt hover:underline">{site.phoneIntl}</a></p>
              <p><strong className="text-navy">Email:</strong> <a href={`mailto:${site.email}`} className="break-all font-semibold text-cobalt hover:underline">{site.email}</a></p>
              <p><strong className="text-navy">Media Sosial:</strong>{" "}
                <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-cobalt hover:underline">IG {site.socials.instagram.handle}</a> ·{" "}
                <a href={site.socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-cobalt hover:underline">TikTok {site.socials.tiktok.handle}</a>
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton href={map} variant="cobalt">Buka di peta</PillButton>
              {wa && <PillButton href={wa} variant="outline">Chat WhatsApp</PillButton>}
            </div>
          </div>
          <div data-g-right className="flex min-w-0 flex-col justify-between will-change-transform">
            <div>
              <Title size="xl" className="text-navy">Berkunjung</Title>
              <p className="mt-6 border-t-2 border-navy pt-5 text-lg leading-relaxed text-muted md:text-xl">Jika ingin berkunjung ke pabrik untuk melihat fasilitas produksi atau mendiskusikan kerja sama maklon, hubungi kami lebih dulu agar tim kami dapat menyiapkan waktunya.</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl border border-navy/15 bg-white shadow-sm">
              <iframe
                title="Peta lokasi pabrik CV Besuki Jaya Hanuris Sejahtera, Ampel, Boyolali"
                src={embedMap}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 md:h-72"
              />
            </div>
          </div>
        </div>
      </Panel>
    </GsapPageMotion>
  );
}
