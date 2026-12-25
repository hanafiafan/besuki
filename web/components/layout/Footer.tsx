import Image from "next/image";
import Link from "next/link";
import MotionToggle from "@/components/ui/MotionToggle";
import Panel from "@/components/ui/Panel";
import { site, waLink } from "@/lib/data";
import { mainNav } from "@/lib/nav";

const label = "text-sm text-white/80";
const link = "inline-block py-1 transition-colors hover:text-amber-soft";

// Footer hanya memuat navigasi dan kontak. Ajakan bertindak ada di tiap halaman (CtaPanel), supaya tidak dobel.
export default function Footer() {
  const wa = waLink("Halo Besuki, saya ingin berkonsultasi mengenai produk / maklon.");

  return (
    <Panel as="footer" className="bg-cobalt text-white">
      <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
        <div>
          <Link href="/" aria-label="Besuki, beranda" className="inline-block">
            <Image src="/logo/05-horizontal-navy.svg" alt="" width={1431} height={300} className="h-11 w-auto brightness-0 invert" />
          </Link>
          <address className="mt-6 max-w-xs leading-relaxed not-italic text-white/90">{site.address}</address>
          <dl className="mt-6 space-y-3">
            <div><dt className={label}>WhatsApp</dt><dd><a href={wa} target="_blank" rel="noopener noreferrer" className={`${link} font-bold`}>{site.phoneIntl}</a></dd></div>
            <div><dt className={label}>Email</dt><dd><a href={`mailto:${site.email}`} className={`${link} font-bold`}>{site.email}</a></dd></div>
            <div>
              <dt className={label}>Media sosial</dt>
              <dd className="flex flex-wrap gap-x-5 font-bold">
                <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
                <a href={site.socials.tiktok.url} target="_blank" rel="noopener noreferrer" className={link}>TikTok</a>
              </dd>
            </div>
          </dl>
        </div>

        <nav aria-label="Peta situs" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-5">
          {mainNav.map((item) => (
            <div key={item.label}>
              <h2 className="mb-2"><Link href={item.href} className="display inline-block py-1 text-xl transition-colors hover:text-amber-soft">{item.label}</Link></h2>
              <ul className="text-[0.95rem] text-white/90">
                {item.children.map((c) => (
                  <li key={c.href + c.label}><Link href={c.href} className={link}>{c.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container-site">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-white/25 py-6 text-sm text-white/85">
          <p>© 2026 {site.name}</p>
          <p>NIB {site.nibBjhs}, Halal {site.halalNumber}</p>
          <MotionToggle className="py-0.5 font-bold text-white underline underline-offset-4 transition-colors hover:text-amber-soft motion-reduce:hidden" />
        </div>
        {/* Nama merek selebar halaman, berdiri di tepi bawah layar. */}
        <div aria-hidden="true" className="@container mt-4 overflow-hidden">
          <p className="display h-[0.7em] whitespace-nowrap text-[48cqw] leading-[0.8] text-amber">Besuki</p>
        </div>
      </div>
    </Panel>
  );
}
