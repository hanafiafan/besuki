import Link from "next/link";
import Panel from "@/components/ui/Panel";
import Title from "@/components/ui/Title";
import { brandLines } from "@/lib/data";

// Daftar merek sendiri. Namanya yang berbicara, jadi cukup tipografi tanpa foto.
export default function BrandLines() {
  return (
    <Panel className="bg-navy text-white">
      <div className="container-site grid gap-8 pb-14 pt-8 md:pb-24 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
        <div>
          <Title size="xl">Merek dari dapur kami</Title>
          <p className="mt-4 max-w-sm leading-relaxed text-white/85 md:text-lg">Cari nama ini di kemasannya. Semuanya abon yang kami masak sendiri.</p>
        </div>
        <ul className="border-t border-white/25">
          {brandLines.map((b) => (
            <li key={b.meat + b.name} className="border-b border-white/25">
              <Link href={`/produk/${b.slug}`} className="group grid items-baseline gap-x-8 gap-y-1 py-4 transition-colors hover:text-amber sm:grid-cols-[1fr_12rem] md:py-5">
                <span className="display text-4xl transition-transform duration-500 ease-out-expo group-hover:translate-x-3 md:text-6xl">{b.name}</span>
                <span className="text-white/85">{b.meat}{b.variants && <span className="block text-sm text-white/75">{b.variants}</span>}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
