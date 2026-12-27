import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: "Dapur Kelola Website — Besuki", template: "%s | Dapur Kelola Besuki" },
  description: "Ruang kerja mudah untuk mengelola pesan maklon, produk, berita, foto galeri, dan informasi resmi CV Besuki Jaya Hanuris Sejahtera.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${bricolage.variable} antialiased`}>
      <body className="min-h-screen bg-cream font-sans text-ink">{children}</body>
    </html>
  );
}
