// Satu-satunya sumber struktur menu panel. Ubah di sini, sidebar & judul halaman ikut berubah.

export type IconName =
  | "home"
  | "inbox"
  | "layout"
  | "edit"
  | "box"
  | "news"
  | "image"
  | "chart"
  | "gauge"
  | "key"
  | "building"
  | "help"
  | "briefcase"
  | "shield";

export type NavItem = {
  href: string;
  label: string;
  hint: string;
  icon: IconName;
  badge?: "unread";
};

export type NavSection = {
  id: "ringkasan" | "cms" | "advanced" | "setting";
  label: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    id: "ringkasan",
    label: "Ringkasan",
    items: [
      { href: "/", label: "Ikhtisar", hint: "Pantauan harian", icon: "home" },
      { href: "/pesan", label: "Pesan masuk", hint: "Penawaran maklon & WhatsApp", icon: "inbox", badge: "unread" },
    ],
  },
  {
    id: "cms",
    label: "CMS",
    items: [
      { href: "/cms", label: "Semua halaman", hint: "Pilih atau buat halaman", icon: "layout" },
      { href: "/editor", label: "Visual editor", hint: "Klik dan edit langsung", icon: "edit" },
      { href: "/produk", label: "Produk & merek", hint: "Abon sapi, ayam, merek", icon: "box" },
      { href: "/berita", label: "Berita & kegiatan", hint: "Tulis kabar terbaru", icon: "news" },
      { href: "/galeri", label: "Foto galeri", hint: "Foto asli pabrik", icon: "image" },
    ],
  },
  {
    id: "advanced",
    label: "Advanced",
    items: [
      { href: "/analitik", label: "Analitik & pixel", hint: "GTM, GA4, Meta, TikTok", icon: "chart" },
      { href: "/optimasi", label: "Skor SEO & AI", hint: "SEO, AEO, GEO, AIO, SXO", icon: "gauge" },
      { href: "/api-ai", label: "Token API & AI", hint: "Koneksi Claude, ChatGPT, MCP", icon: "key" },
    ],
  },
  {
    id: "setting",
    label: "Setting",
    items: [
      { href: "/profil", label: "Kontak & izin resmi", hint: "Alamat, WA, BPOM, Halal", icon: "building" },
      { href: "/faq", label: "Tanya jawab & maklon", hint: "FAQ dan syarat OEM", icon: "help" },
      { href: "/lowongan", label: "Lowongan kerja", hint: "Buka atau tutup rekrutmen", icon: "briefcase" },
      { href: "/pengaturan", label: "Akun & keamanan", hint: "Kata sandi, staf, riwayat", icon: "shield" },
    ],
  },
];

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function findNav(pathname: string): { section: NavSection; item: NavItem } | null {
  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      if (isActivePath(pathname, item.href)) return { section, item };
    }
  }
  return null;
}
