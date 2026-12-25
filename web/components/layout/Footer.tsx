import Link from "next/link";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import Seal from "@/components/ui/Seal";
import Title from "@/components/ui/Title";
import { site, waLink } from "@/lib/data";
import { mainNav } from "@/lib/nav";

export default function Footer() {
  const wa = waLink("Halo Besuki, saya ingin berkonsultasi mengenai produk / maklon.");

  return (
    <Panel as="footer" id="site-footer" className="bg-cobalt text-white">
      <div className="container-site grid gap-8 py-12 md:grid-cols-[1.35fr_1fr] md:py-16">
        <div>
          <Title as="h2" size="xl" className="max-w-[14ch]">Punya produk yang ingin dibuat?</Title>
          <p className="mt-4 max-w-md text-base text-white/85 md:text-lg">Ceritakan kebutuhan maklon (OEM &amp; White Label) atau distribusi Anda. Tim Besuki siap mendampingi dari resep hingga pengiriman.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 md:self-end md:justify-self-end">
          <Seal text="Sejak 1984 · Besuki · Boyolali · " className="hidden size-20 text-navy-deep sm:grid md:size-24" />
          <PillButton href="/maklon/penawaran" variant="white">Minta penawaran</PillButton>
        </div>
      </div>

      <nav aria-label="Peta situs" className="border-t border-white/20">
        <div className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:py-14 lg:grid-cols-5">
          {mainNav.map((item) => (
            <div key={item.label}>
              <h2 className="mb-3"><Link href={item.href} className="display text-xl transition-colors hover:text-amber md:text-2xl">{item.label}</Link></h2>
              <ul className="space-y-2 text-sm text-white/85">
                {item.children.map((c) => (
                  <li key={c.href + c.label}><Link href={c.href} className="transition-colors hover:text-amber">{c.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {/* Kontak resmi & media sosial */}
      <div className="border-t border-white/20">
        <div className="container-site grid gap-5 py-6 text-sm text-white/90 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-amber">WhatsApp</span>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-bold hover:text-amber">{site.phoneIntl}</a>
          </div>
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-amber">Email Resmi</span>
            <a href={`mailto:${site.email}`} className="mt-1 inline-block font-bold hover:text-amber">{site.email}</a>
          </div>
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-amber">Media Sosial</span>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-bold">
              <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-amber">IG {site.socials.instagram.handle}</a>
              <a href={site.socials.tiktok.url} target="_blank" rel="noopener noreferrer" className="hover:text-amber">TikTok {site.socials.tiktok.handle}</a>
            </div>
          </div>
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-amber">Legalitas</span>
            <p className="mt-1 font-semibold text-white/85">NIB {site.nibBjhs} · Halal {site.halalNumber}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 pb-24 pt-5 text-xs text-white/75 sm:pb-20 sm:pr-56 sm:text-sm">
          <p>© 2026 {site.name} · Sejak {site.founded}</p>
          <address className="not-italic">{site.address}</address>
        </div>
      </div>
    </Panel>
  );
}
