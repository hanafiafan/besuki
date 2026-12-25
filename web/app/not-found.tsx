import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { ArrowIcon } from "@/components/ui/PillButton";

export const metadata: Metadata = { title: "Halaman tidak ditemukan", robots: { index: false } };

const ways = [
  { href: "/produk", name: "Produk", text: "Abon sapi, abon ayam, dan kemasannya", cls: "bg-cobalt text-white" },
  { href: "/maklon", name: "Maklon", text: "Buat abon dengan merek Anda", cls: "bg-amber text-navy-deep" },
  { href: "/hubungi-kami", name: "Kontak", text: "WhatsApp, email, dan formulir", cls: "bg-navy text-white" },
  { href: "/", name: "Beranda", text: "Mulai lagi dari depan", cls: "bg-cream text-navy" },
];

export default function NotFound() {
  return (
    <>
      <PageHero title="Halaman tidak ditemukan" lead="Alamat yang Anda buka tidak ada atau sudah dipindah. Mungkin yang Anda cari ada di sini." bg="brown" pita={["Salah alamat", "404", "Dari Besuki"]} />
      <nav aria-label="Halaman utama" className="grid sm:grid-cols-2 lg:grid-cols-4">
        {ways.map((w) => (
          <Link key={w.href} href={w.href} className={`group flex min-h-56 flex-col justify-between gap-8 p-6 focus-visible:-outline-offset-4 sm:p-8 lg:min-h-80 ${w.cls}`}>
            <ArrowIcon className="size-9 transition-transform duration-500 ease-out-expo group-hover:translate-x-3" />
            <span><span className="display block text-5xl xl:text-6xl">{w.name}</span><span className="mt-2 block">{w.text}</span></span>
          </Link>
        ))}
      </nav>
    </>
  );
}
