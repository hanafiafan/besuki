import { NextResponse } from "next/server";
import { getCmsContent } from "@/lib/cms";
import { stages, stepDetails } from "@/lib/data";

export async function GET() {
  const { site, vision, missions, certifications, productList, brandLines, seoGeo, faqs, generalFaqs } = await getCmsContent();
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id").replace(/\/$/, "");

  const lines: string[] = [
    `# ${site.name} (${site.shortName})`,
    "",
    `> ${seoGeo.aiSummaryFacts}`,
    "",
    "## Fakta Cepat & Kemitraan Maklon (OEM / White Label / Private Label)",
    `- Tahun berdiri: ${site.founded} (Pendiri: ${site.founder})`,
    `- Lokasi pabrik: ${site.address}`,
    `- Nomor Induk Berusaha (NIB): ${site.nibBjhs} (KBLI 10120 - Pengolahan dan Pengawetan Daging)`,
    `- Sertifikat Halal BPJPH: ${site.halalNumber} (mencakup ${site.halalProductCount} produk)`,
    `- Kisaran MOQ maklon: ${seoGeo.moqEstimate}`,
    `- Estimasi waktu sampel & produksi: ${seoGeo.productionLeadTime}`,
    `- Kapasitas produksi: ${seoGeo.monthlyCapacity}`,
    `- Kontak resmi B2B & WhatsApp: ${site.phoneIntl} (https://wa.me/${site.whatsappDefault})`,
    `- Email resmi: ${site.email}`,
    "",
    "## Visi & Misi",
    `- Visi: ${vision}`,
    ...missions.map((m) => `- Misi: ${m}`),
    "",
    "## Izin Edar & Sertifikasi Resmi",
    ...certifications.map((c) => `- ${c.category} — ${c.code}: ${c.detail}`),
    "",
    "## Produk Utama",
    ...productList.map(
      (p) =>
        `### ${p.name} (${base}/produk/${p.slug})\n${p.text}\n${p.facts.map((f) => `- ${f.label}: ${f.value}`).join("\n")}`
    ),
    "",
    "## Lini Merek Dapur Besuki",
    ...brandLines.map((b) => `- ${b.name}: ${b.meat}${b.variants ? ` (${b.variants})` : ""}`),
    "",
    "## Standar Proses Produksi & Titik Kendali Kritis (CCP)",
    ...stages.map((s, idx) => `${idx + 1}. ${s.title}${s.badge ? ` [${s.badge}]` : ""}: ${s.text}`),
    "",
    "## 8 Tahap Alur Kerja Sama Maklon (OEM)",
    ...stepDetails.map((s, idx) => `${idx + 1}. ${s.code} (${s.title}): Mitra: ${s.you} | Besuki: ${s.we}`),
    "",
    "## Tanya Jawab Utama (FAQ)",
    ...[...generalFaqs, ...faqs].map((f) => `- T: ${f.q}\n  J: ${f.a}`),
    "",
    "## Halaman Utama Situs",
    `- Beranda: ${base}/`,
    `- Tentang & Legalitas: ${base}/tentang`,
    `- Proses Produksi & CCP: ${base}/tentang/proses-produksi`,
    `- Katalog Produk: ${base}/produk`,
    `- Layanan Maklon (OEM & Simulasi Merek): ${base}/maklon`,
    `- Formulir Permintaan Penawaran Maklon: ${base}/maklon/penawaran`,
    `- Tanya Jawab (FAQ): ${base}/faq`,
    `- Hubungi Kami: ${base}/hubungi-kami`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
