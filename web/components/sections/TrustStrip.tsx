import Link from "next/link";
import { site } from "@/lib/data";

const items = [
  { code: `Sejak ${site.founded}`, label: "40+ Tahun Pengalaman" },
  { code: "BPOM RI MD", label: "3 Izin Edar Aktif s.d. 2030" },
  { code: `Halal ${site.halalNumber}`, label: `${site.halalProductCount} Produk Tersertifikasi` },
  { code: "Standar CPPOB", label: "Kontrol CCP 100°C & 140°C" },
  { code: `NIB ${site.nibBjhs}`, label: "KBLI 10120 · Resmi" },
];

// Bilah kepercayaan & legalitas arsitektural langsung di bawah Hero/Categories.
export default function TrustStrip() {
  return (
    <section aria-label="Ringkasan legalitas dan sertifikasi" className="border-y border-navy/10 bg-navy-deep text-white">
      <div className="container-site flex flex-wrap items-center justify-between gap-4 py-4">
        <ul className="grid flex-1 grid-cols-1 gap-x-5 gap-y-3 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {items.map((it) => (
            <li key={it.code} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-amber/20 text-amber" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block break-words text-xs font-extrabold uppercase tracking-wider text-amber">{it.code}</span>
                <span className="block text-[11px] text-white/80">{it.label}</span>
              </span>
            </li>
          ))}
        </ul>
        <Link
          href="/tentang#legalitas"
          className="hidden shrink-0 rounded-full border border-white/25 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white transition-colors hover:border-amber hover:bg-amber hover:text-navy-deep xl:inline-block"
        >
          Verifikasi &rarr;
        </Link>
      </div>
    </section>
  );
}
