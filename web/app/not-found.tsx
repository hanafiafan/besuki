import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CtaPanel from "@/components/ui/CtaPanel";

export const metadata: Metadata = { title: "Halaman tidak ditemukan", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHero title="Halaman tidak ditemukan" lead="Alamat yang Anda buka tidak ada atau sudah dipindah." bg="brown" />
      <CtaPanel title="Kembali ke beranda" text="Dari sana Anda bisa menuju produk, maklon, dan berita." href="/" label="Ke beranda" />
    </>
  );
}
