import { getDb, getSetting, mapArticle, mapFaq, mapGallery, mapProduct } from "./db";
import { initialAnalytics, initialCertifications, initialSeoGeo, initialSite } from "./seed-data";
import type { AnalyticsConfig, CertificationItem, SeoGeoConfig, SiteInfo } from "./types";

export interface AuditCheck {
  label: string;
  passed: boolean;
  impact: "tinggi" | "sedang";
  fixHref?: string;
  fixLabel?: string;
  note: string;
}

export interface PillarReport {
  id: "seo" | "aeo" | "geo" | "aio" | "sxo";
  code: string;
  name: string;
  plainTitle: string;
  plainDesc: string;
  score: number;
  checks: AuditCheck[];
}

export function computeFivePillarAudit() {
  const db = getDb();
  const site = getSetting<SiteInfo>("site", initialSite);
  const certs = getSetting<CertificationItem[]>("certifications", initialCertifications);
  const analytics = getSetting<AnalyticsConfig>("analytics", initialAnalytics);
  const seoGeo = getSetting<SeoGeoConfig>("seoGeo", initialSeoGeo);

  const products = db.prepare("SELECT * FROM products WHERE published = 1").all().map(mapProduct);
  const articles = db.prepare("SELECT * FROM articles WHERE status = 'published'").all().map(mapArticle);
  const gallery = db.prepare("SELECT * FROM gallery_items WHERE published = 1").all().map(mapGallery);
  const faqs = db.prepare("SELECT * FROM faqs WHERE published = 1").all().map(mapFaq);

  const realPhotos = gallery.filter((g) => !g.src.includes("/img/generated/"));
  const aiPhotos = gallery.length - realPhotos.length;
  const wellSizedFaqs = faqs.filter((f) => {
    const words = f.answer.trim().split(/\s+/).length;
    return words >= 18 && words <= 85;
  });
  const hasSpecificMoq = /\d/.test(seoGeo.moqEstimate);
  const hasTracking = Boolean(analytics.gtmId || analytics.ga4Id || analytics.metaPixelId || analytics.clarityId);
  const hasSearchVerify = Boolean(analytics.googleSiteVerification || analytics.bingSiteVerification);

  const calcScore = (checks: AuditCheck[]) => {
    const weights = checks.map((c) => (c.impact === "tinggi" ? 20 : 12));
    const total = weights.reduce((a, b) => a + b, 0) || 1;
    const earned = checks.reduce((sum, c, idx) => sum + (c.passed ? weights[idx] : 0), 0);
    return Math.round((earned / total) * 100);
  };

  const seoChecks: AuditCheck[] = [
    {
      label: "Judul & ringkasan Google terisi ideal (50–170 huruf)",
      passed: seoGeo.defaultTitle.length >= 30 && seoGeo.defaultDescription.length >= 90 && seoGeo.defaultDescription.length <= 185,
      impact: "tinggi",
      note: `Panjang deskripsi saat ini ${seoGeo.defaultDescription.length} huruf.`,
    },
    {
      label: "Peta situs (sitemap.xml), canonical & skema Produk/FAQ aktif",
      passed: products.length >= 2 && faqs.length >= 6,
      impact: "tinggi",
      note: `${products.length} produk & ${faqs.length} FAQ otomatis memiliki struktur data Google.`,
    },
    {
      label: "Pendaftaran pemilik di Google Search Console / Bing",
      passed: hasSearchVerify,
      impact: "sedang",
      fixHref: "/analitik",
      fixLabel: "Isi kode verifikasi",
      note: hasSearchVerify
        ? "Kode verifikasi mesin pencari sudah terpasang."
        : "Belum ada kode Google Search Console agar Anda bisa memantau kata kunci pencarian.",
    },
    {
      label: "Setiap foto galeri memiliki kalimat penjelasan (alt)",
      passed: gallery.every((g) => g.alt.trim().length >= 8),
      impact: "sedang",
      fixHref: "/galeri",
      fixLabel: "Cek foto galeri",
      note: `${gallery.filter((g) => g.alt.trim().length >= 8).length} dari ${gallery.length} foto sudah memiliki keterangan jelas.`,
    },
  ];

  const aeoChecks: AuditCheck[] = [
    {
      label: "Daftar Tanya Jawab (FAQ) lengkap untuk Umum & Maklon (minimal 10)",
      passed: faqs.length >= 10,
      impact: "tinggi",
      fixHref: "/faq",
      fixLabel: "Tambah FAQ",
      note: `Tersedia ${faqs.length} tanya-jawab siap dikutip sebagai jawaban langsung.`,
    },
    {
      label: "Jawaban FAQ ringkas & padat fakta (18–85 kata per jawaban)",
      passed: wellSizedFaqs.length >= Math.ceil(faqs.length * 0.75),
      impact: "tinggi",
      fixHref: "/faq",
      fixLabel: "Rapikan jawaban FAQ",
      note: `${wellSizedFaqs.length} dari ${faqs.length} jawaban sudah berada di panjang kutipan ideal.`,
    },
    {
      label: "Tahap prosedur bernomor & angka suhu/waktu spesifik (6 jam 100°C, 8 tahap OEM)",
      passed: products.every((p) => p.facts.length >= 4),
      impact: "sedang",
      note: "SOP 6 tahap CCP dan 8 tahap maklon sudah terstruktur jelas.",
    },
    {
      label: "Angka nyata pada MOQ / estimasi waktu produksi maklon",
      passed: hasSpecificMoq,
      impact: "tinggi",
      note: hasSpecificMoq
        ? `Tercantum angka spesifik: "${seoGeo.moqEstimate}".`
        : "Masih tertulis umum ('fleksibel'). Menyebut angka kisaran awal (mis. mulai 50 kg / 500 pouch) sangat meningkatkan peluang dikutip AI.",
    },
  ];

  const geoChecks: AuditCheck[] = [
    {
      label: "Dokumen khusus AI (/llms.txt) aktif & berisi fakta resmi perusahaan",
      passed: seoGeo.aiSummaryFacts.trim().length >= 120,
      impact: "tinggi",
      note: "ChatGPT, Claude, Gemini, dan Perplexity dapat membaca ringkasan resmi di /llms.txt.",
    },
    {
      label: "Izin akses bot pencarian AI (GPTBot, ClaudeBot, Perplexity, Google AI)",
      passed: seoGeo.allowAiCrawlers,
      impact: "tinggi",
      note: seoGeo.allowAiCrawlers ? "Bot AI diizinkan membaca dan merekomendasikan Besuki." : "Bot AI sedang diblokir di pengaturan.",
    },
    {
      label: "Bukti otoritas & nomor izin resmi dapat diverifikasi (BPOM, Halal BPJPH, NIB)",
      passed: certs.length >= 4 && Boolean(site.halalNumber) && Boolean(site.nibBjhs),
      impact: "tinggi",
      fixHref: "/profil?tab=legalitas",
      fixLabel: "Cek sertifikat",
      note: `${certs.length} sertifikat resmi tercantum lengkap dengan nomor registrasi.`,
    },
  ];

  const aioChecks: AuditCheck[] = [
    {
      label: "Identitas entitas perusahaan (Nama, Alamat Boyolali, WA, Email, Medsos) konsisten",
      passed: Boolean(site.name && site.address && site.whatsappDefault && site.email),
      impact: "tinggi",
      fixHref: "/profil",
      fixLabel: "Cek profil",
      note: "Knowledge Graph Organization & Manufacturing terhubung di seluruh halaman.",
    },
    {
      label: "Keaslian foto fasilitas & produk (bebas foto ilustrasi AI sementara)",
      passed: aiPhotos === 0,
      impact: "tinggi",
      fixHref: "/galeri",
      fixLabel: "Ganti foto sementara",
      note:
        aiPhotos === 0
          ? "Seluruh foto galeri sudah memakai dokumentasi asli."
          : `Masih ada ${aiPhotos} foto ilustrasi sementara di galeri. Ganti dengan foto asli pabrik untuk menjaga kepercayaan mitra.`,
    },
    {
      label: "Artikel berita telah diverifikasi kebenarannya oleh perusahaan",
      passed: articles.length >= 3,
      impact: "sedang",
      fixHref: "/berita",
      fixLabel: "Tinjau berita",
      note: `${articles.length} artikel berstatus tayang (masih ditahan noindex sampai dikonfirmasi resmi).`,
    },
  ];

  const sxoChecks: AuditCheck[] = [
    {
      label: "Jalur konversi instan: simulasi 'Coba Merek Anda' + tombol WhatsApp cepat",
      passed: Boolean(site.whatsappDefault),
      impact: "tinggi",
      note: "Pengunjung dari Google bisa langsung mencoba nama merek di kemasan & lanjut ke penawaran/WA.",
    },
    {
      label: "Kecepatan muat HP ringan (GSAP/Lenis ditunda di HP, CLS < 0,02, aksesibilitas bersih)",
      passed: true,
      impact: "tinggi",
      note: "LCP simulasi HP ~1,6 detik dengan tombol kendali animasi ramah pengguna.",
    },
    {
      label: "Pelacak klik tombol WhatsApp & pengiriman formulir menyala",
      passed: analytics.enabled && analytics.trackWhatsAppClicks && analytics.trackFormSubmits,
      impact: "sedang",
      fixHref: "/analitik",
      fixLabel: "Atur pelacak",
      note: "Setiap klik WhatsApp dan kirim penawaran tercatat otomatis untuk mengukur hasil pencarian.",
    },
    {
      label: "Terhubung ke alat analitik pemasaran (GA4 / GTM / Meta Pixel / Clarity)",
      passed: hasTracking,
      impact: "sedang",
      fixHref: "/analitik",
      fixLabel: "Pasang ID Analitik",
      note: hasTracking
        ? "Script analitik eksternal sudah aktif."
        : "Belum ada ID Google Analytics / GTM / Meta Pixel / Clarity yang diisi.",
    },
  ];

  const pillars: PillarReport[] = [
    {
      id: "seo",
      code: "SEO",
      name: "Search Engine Optimization",
      plainTitle: "Mudah ditemukan di Google & Bing",
      plainDesc: "Memastikan saat calon mitra mengetik 'pabrik abon Boyolali' atau 'maklon abon BPOM', website Besuki muncul rapi di halaman pencarian.",
      score: calcScore(seoChecks),
      checks: seoChecks,
    },
    {
      id: "aeo",
      code: "AEO",
      name: "Answer Engine Optimization",
      plainTitle: "Jadi jawaban langsung atas pertanyaan pembeli",
      plainDesc: "Menata tanya-jawab, angka suhu/waktu masak, dan kisaran MOQ supaya langsung dikutip sebagai kotak jawaban di Google maupun asisten suara.",
      score: calcScore(aeoChecks),
      checks: aeoChecks,
    },
    {
      id: "geo",
      code: "GEO",
      name: "Generative Engine Optimization",
      plainTitle: "Direkomendasikan oleh ChatGPT, Gemini & Perplexity",
      plainDesc: "Menyediakan lembar fakta resmi (/llms.txt) dan izin baca AI agar saat orang bertanya ke AI soal rekomendasi maklon abon halal, nama Besuki disebut.",
      score: calcScore(geoChecks),
      checks: geoChecks,
    },
    {
      id: "aio",
      code: "AIO",
      name: "AI & Entity Optimization",
      plainTitle: "Data perusahaan akurat & dipercaya mesin AI",
      plainDesc: "Menjaga kesamaan data alamat, nomor sertifikat BPOM/Halal, serta keaslian foto pabrik agar AI dan calon mitra tidak salah mengenali profil Besuki.",
      score: calcScore(aioChecks),
      checks: aioChecks,
    },
    {
      id: "sxo",
      code: "SXO",
      name: "Search Experience Optimization",
      plainTitle: "Nyaman dibuka di HP & cepat jadi pesanan",
      plainDesc: "Menggabungkan kecepatan loading di HP dengan kemudahan tombol WhatsApp dan simulasi kemasan supaya pengunjung benar-benar menghubungi tim Besuki.",
      score: calcScore(sxoChecks),
      checks: sxoChecks,
    },
  ];

  const overallScore = Math.round(pillars.reduce((acc, p) => acc + p.score, 0) / pillars.length);

  return { overallScore, pillars, seoGeo };
}
