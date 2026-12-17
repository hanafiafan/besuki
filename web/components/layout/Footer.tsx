import Link from "next/link";
import Panel from "@/components/ui/Panel";
import PillButton from "@/components/ui/PillButton";
import { site } from "@/lib/data";
import { mainNav } from "@/lib/nav";

export default function Footer() {
  return (
    <Panel as="footer" className="bg-cobalt text-white">
      <div className="grid gap-10 p-8 md:grid-cols-[1.4fr_1fr] md:p-14">
        <div>
          <h2 className="display max-w-[14ch] text-[clamp(2.5rem,5vw,4.5rem)]">Punya produk yang ingin dibuat?</h2>
          <p className="mt-5 max-w-md text-lg text-white/85">Ceritakan kebutuhan Anda. Tim Besuki membalas dan membantu sampai pesanan terkirim.</p>
        </div>
        <div className="md:self-end md:justify-self-end">
          <PillButton href="/maklon/penawaran" variant="white">Minta penawaran</PillButton>
        </div>
      </div>

      <nav aria-label="Peta situs" className="grid gap-10 border-t border-white/25 p-8 sm:grid-cols-2 md:p-14 lg:grid-cols-5">
        {mainNav.map((item) => (
          <div key={item.label}>
            <h2 className="mb-4"><Link href={item.href} className="display text-3xl transition-colors hover:text-amber">{item.label}</Link></h2>
            <ul className="space-y-2.5 text-white/85">
              {item.children.map((c) => (
                <li key={c.href + c.label}><Link href={c.href} className="transition-colors hover:text-amber">{c.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/25 px-8 py-6 text-sm text-white/75 md:px-14">
        <p>© 2026 {site.name}</p>
        <address className="not-italic">{site.address}</address>
      </div>
    </Panel>
  );
}
