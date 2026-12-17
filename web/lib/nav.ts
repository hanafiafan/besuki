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
      { label: "Profil & Sejarah", href: "/tentang", desc: "Akar Dukuh Besuki, visi misi, dan perjalanan BJHS" },
      { label: "Proses Produksi", href: "/tentang/proses-produksi", desc: "Empat tahap kontrol mutu dari rebusan ke kemasan" },
      { label: "Fasilitas & QC", href: "/tentang/fasilitas", desc: "Dapur higienis, laboratorium mutu, dan gudang" },
      { label: "Tata Kelola & CSR", href: "/tentang#tata-kelola", desc: "Prinsip GCG, manajemen risiko, dan keberlanjutan" },
      { label: "Lokasi Pabrik", href: "/tentang/lokasi", desc: "Alamat lengkap dan rute ke Ampel, Boyolali" },
    ],
    feature: {
      title: "Dari Dukuh Besuki",
      text: "Sentra pangan olahan terstandar di Ampel, Boyolali, Jawa Tengah.",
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
      { label: "Semua Produk", href: "/produk", desc: "Rangkaian lengkap abon dan dendeng Besuki" },
      { label: "Abon Sapi", href: "/produk/abon-sapi", desc: "Serat panjang renyah, bumbu rempah pilihan", badge: "Unggulan" },
      { label: "Abon Ayam", href: "/produk/abon-ayam", desc: "Tekstur lembut dan ringan untuk keluarga" },
      { label: "Dendeng Sapi", href: "/produk/dendeng", desc: "Irisan daging berbumbu manis-gurih khas Jawa", badge: "Spesial" },
      { label: "Format Kemasan", href: "/produk/kemasan", desc: "Pouch berdiri, toples premium, dan sachet" },
    ],
    feature: {
      title: "Abon Sapi Pilihan",
      text: "Serat panjang hasil pengepresan terkontrol agar renyah dan tahan lama.",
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
      { label: "Layanan Maklon (OEM)", href: "/maklon", desc: "Produksi abon & dendeng dengan merek Anda", badge: "Populer" },
      { label: "Alur Kerja Sama", href: "/maklon/alur-kerja", desc: "4 tahap terukur: konsultasi hingga pengiriman" },
      { label: "Syarat & Ketentuan", href: "/maklon/syarat", desc: "MOQ fleksibel, waktu produksi, dan sampel R&D" },
      { label: "Mitra Distribusi", href: "/mitra-distribusi", desc: "Agen, grosir, dan ritel di seluruh wilayah" },
      { label: "Minta Penawaran", href: "/maklon/penawaran", desc: "Formulir konsultasi cepat dengan tim B2B" },
    ],
    feature: {
      title: "Merek Anda, Dapur Kami",
      text: "Kemasan pouch, toples, atau sachet siap edar untuk brand kuliner Anda.",
      href: "/maklon/penawaran",
      img: "/img/generated/maklon-packaging.jpg",
      badge: "Kemitraan B2B",
    },
  },
  {
    label: "Media",
    href: "/berita",
    variant: "editorial-media",
    children: [
      { label: "Semua Berita & Artikel", href: "/berita", desc: "Kabar terbaru seputar perusahaan dan industri" },
      { label: "Kegiatan & Kemitraan", href: "/berita/kategori/kegiatan", desc: "Forum ritel, maklon, dan acara Besuki" },
      { label: "CSR & Komunitas", href: "/berita/kategori/csr", desc: "Pemberdayaan pemasok lokal dan program K3L" },
      { label: "Galeri Foto", href: "/galeri", desc: "Dokumentasi dapur, produk, dan pengiriman" },
    ],
    feature: {
      title: "Ekspansi Dapur Produksi",
      text: "Peningkatan kapasitas lini pengolahan higienis di Ampel, Boyolali.",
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
      { label: "Hubungi Kami", href: "/hubungi-kami", desc: "Layanan pelanggan & kemitraan bisnis" },
      { label: "Karir & Lowongan", href: "/karier", desc: "6 posisi terbuka di produksi, QC, & pemasaran", badge: "6 Posisi" },
      { label: "Program Magang & PKL", href: "/karier#magang", desc: "Kesempatan praktik industri bagi SMK & mahasiswa" },
      { label: "Tanya Jawab (FAQ)", href: "/faq", desc: "Jawaban cepat seputar produk, maklon, & distribusi" },
    ],
    feature: {
      title: "Tumbuh Bersama Besuki",
      text: "Bergabung di lingkungan kerja manufaktur pangan yang kolaboratif.",
      href: "/karier",
      img: "/img/generated/csr-spices.jpg",
      badge: "Rekrutmen Aktif",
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
