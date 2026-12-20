export type NavChild = { label: string; href: string; desc: string; badge?: string };
export type NavVariant = "grid-feature" | "showcase-cards" | "workflow-steps" | "editorial-media" | "action-split";
export type NavItem = {
  label: string;
  href: string;
  variant: NavVariant;
  children: NavChild[];
  feature: { title: string; text: string; href: string; img: string; badge?: string };
};

export const mainNav: NavItem[] = [
  {
    label: "Tentang",
    href: "/tentang",
    variant: "grid-feature",
    children: [
      { label: "Profil & Sejarah 1984", href: "/tentang", desc: "Berdiri sejak 1984 oleh Bapak Winoto, visi, misi, & nilai" },
      { label: "Legalitas & Sertifikasi", href: "/tentang#legalitas", desc: "BPOM RI MD, Halal BPJPH (62 produk), SPP-IRT, CPPOB, & NIB", badge: "Resmi" },
      { label: "Proses Produksi & CCP", href: "/tentang/proses-produksi", desc: "6 tahap SOP dengan 2 titik kendali kritis suhu & waktu" },
      { label: "Fasilitas & QC", href: "/tentang/fasilitas", desc: "Dapur CPPOB, uji kadar air, & gudang FIFO/FEFO" },
      { label: "Tata Kelola & CSR", href: "/tentang#tata-kelola", desc: "Keamanan pangan, kerahasiaan mitra, & pemberdayaan SDM" },
      { label: "Lokasi Pabrik", href: "/tentang/lokasi", desc: "Dukuh Besuki, Desa Tanduk, Ampel, Boyolali" },
    ],
    feature: {
      title: "Berpengalaman Sejak 1984",
      text: "Lebih dari 40 tahun memproduksi abon dan dendeng terstandar BPOM & Halal.",
      href: "/tentang",
      img: "/img/generated/factory-hygienic.jpg",
      badge: "Profil BJHS",
    },
  },
  {
    label: "Produk",
    href: "/produk",
    variant: "showcase-cards",
    children: [
      { label: "Semua Produk", href: "/produk", desc: "Rangkaian abon sapi, abon ayam, & dendeng Besuki" },
      { label: "Abon Sapi", href: "/produk/abon-sapi", desc: "Super 99 (Manis & Pedas), Super Asli, Cap Podang — BPOM RI MD", badge: "BPOM MD" },
      { label: "Abon Ayam", href: "/produk/abon-ayam", desc: "Abon Ayam 99 Super lembut & gurih — BPOM RI MD", badge: "BPOM MD" },
      { label: "Dendeng Sapi", href: "/produk/dendeng", desc: "Irisan daging sapi berbumbu khas Jawa — Halal BPJPH", badge: "Halal" },
      { label: "Format Kemasan", href: "/produk/kemasan", desc: "Pouch, toples, sachet, dan curah plastik PP 1000 g" },
    ],
    feature: {
      title: "Abon Sapi Super 99",
      text: "Bersertifikat BPOM RI MD & Halal BPJPH dengan serat panjang renyah.",
      href: "/produk/abon-sapi",
      img: "/img/generated/product-abon-sapi.jpg",
      badge: "Produk Andalan",
    },
  },
  {
    label: "Maklon & Mitra",
    href: "/maklon",
    variant: "workflow-steps",
    children: [
      { label: "Layanan Maklon (OEM)", href: "/maklon", desc: "White label & private label dengan MOQ fleksibel", badge: "Populer" },
      { label: "Alur Kerja Sama (8 Tahap)", href: "/maklon/alur-kerja", desc: "Consult, Develop, Sample, Approval hingga Delivery" },
      { label: "Syarat & Ketentuan", href: "/maklon/syarat", desc: "MOQ fleksibel, kerahasiaan formula, & daftar persiapan" },
      { label: "Mitra Distribusi", href: "/mitra-distribusi", desc: "Reseller, agen, grosir, dan ritel di seluruh Indonesia" },
      { label: "Minta Penawaran", href: "/maklon/penawaran", desc: "Formulir konsultasi cepat dengan tim B2B Besuki" },
    ],
    feature: {
      title: "Merek Anda, Dapur Kami",
      text: "Didukung fasilitas CPPOB, BPOM RI MD, dan Halal BPJPH untuk brand Anda.",
      href: "/maklon/penawaran",
      img: "/img/generated/maklon-packaging.jpg",
      badge: "OEM & White Label",
    },
  },
  {
    label: "Media",
    href: "/berita",
    variant: "editorial-media",
    children: [
      { label: "Semua Berita & Artikel", href: "/berita", desc: "Kabar terbaru seputar perusahaan, mutu, dan kemitraan" },
      { label: "Kegiatan & Kemitraan", href: "/berita/kategori/kegiatan", desc: "Legalitas, forum ritel, dan kerja sama maklon" },
      { label: "CSR & Komunitas", href: "/berita/kategori/csr", desc: "Pemberdayaan SDM lokal Boyolali dan penerapan CPPOB" },
      { label: "Galeri Foto", href: "/galeri", desc: "Dokumentasi dapur, produk, QC, dan pengiriman" },
    ],
    feature: {
      title: "Ekspansi Dapur Produksi",
      text: "Penguatan kapasitas pengolahan higienis berstandar CPPOB di Boyolali.",
      href: "/berita/ekspansi-kapasitas-dapur-produksi",
      img: "/img/generated/news-distribution.jpg",
      badge: "Sorotan Berita",
    },
  },
  {
    label: "Kontak & Karir",
    href: "/hubungi-kami",
    variant: "action-split",
    children: [
      { label: "Hubungi Kami", href: "/hubungi-kami", desc: "WhatsApp 0851-2466-9498 & email resmi perusahaan" },
      { label: "Karir & Talenta", href: "/karier", desc: "Informasi rekrutmen & database talenta Besuki" },
      { label: "Program Magang & PKL", href: "/karier#magang", desc: "Praktik industri bagi siswa SMK & mahasiswa" },
      { label: "Tanya Jawab (FAQ)", href: "/faq", desc: "Jawaban cepat seputar produk, sertifikasi, & maklon" },
    ],
    feature: {
      title: "Tumbuh Bersama Besuki",
      text: "Warisan industri pangan Boyolali sejak 1984 dengan budaya kerja kolaboratif.",
      href: "/karier",
      img: "/img/generated/csr-spices.jpg",
      badge: "Talenta & Magang",
    },
  },
];

export const navCta = { label: "Minta penawaran", href: "/maklon/penawaran" };

export const isActivePath = (pathname: string, href: string) => {
  const cleanHref = href.split("#")[0];
  return cleanHref === "/" ? pathname === "/" : pathname === cleanHref || pathname.startsWith(cleanHref + "/");
};

export const isItemActive = (pathname: string, item: NavItem) =>
  isActivePath(pathname, item.href) || item.children.some((c) => c.href !== item.href && isActivePath(pathname, c.href));
