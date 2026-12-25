import Link from "next/link";
import { site } from "@/lib/data";

const items = [
  { code: `Sejak ${site.founded}`, label: "Dari Besuki, Boyolali" },
  { code: "BPOM RI MD", label: "3 izin edar, berlaku s.d. 2030" },
  { code: "Halal BPJPH", label: `${site.halalProductCount} produk tersertifikasi` },
  { code: "CPPOB", label: "Suhu dan waktu masak dikontrol" },
];

// Bukti ringkas tepat di bawah hero. Rinciannya ada di label legalitas dan /tentang#legalitas.
export default function TrustStrip() {
  return (
    <section aria-label="Ringkasan legalitas dan sertifikasi" className="bg-navy-deep text-white">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-6">
        <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-5 lg:w-auto lg:flex-1 lg:grid-cols-4">
          {items.map((it) => (
            <li key={it.code} className="min-w-0 border-l-4 border-amber pl-3">
              <span className="display block text-xl text-amber md:text-2xl">{it.code}</span>
              <span className="mt-1 block text-sm leading-snug text-white/80 [overflow-wrap:anywhere]">{it.label}</span>
            </li>
          ))}
        </ul>
        <Link href="/tentang#legalitas" className="py-1 text-sm font-bold underline underline-offset-4 transition-colors hover:text-amber">Lihat semua nomor izin</Link>
      </div>
    </section>
  );
}
