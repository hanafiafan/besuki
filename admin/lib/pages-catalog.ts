export interface BuiltinPageDef {
  path: string;
  title: string;
  group: string;
  desc: string;
}

export const BUILTIN_PAGES: BuiltinPageDef[] = [
  { path: "/", title: "Beranda Utama", group: "Utama", desc: "Halaman depan website Besuki (hero, produk, dapur, maklon, izin, berita)" },
  { path: "/tentang", title: "Tentang Besuki", group: "Tentang", desc: "Sejarah sejak 1984, visi-misi, nilai perusahaan, & sertifikasi" },
  { path: "/tentang/proses-produksi", title: "Proses Produksi & CCP", group: "Tentang", desc: "6 tahap pengolahan abon dari sortasi hingga uji kadar air" },
  { path: "/tentang/fasilitas", title: "Fasilitas & Lab QC", group: "Tentang", desc: "Ruang dapur CPPOB, laboratorium QC, dan gudang logistik" },
  { path: "/tentang/lokasi", title: "Lokasi Pabrik", group: "Tentang", desc: "Peta dan alamat Besuki di Ampel, Boyolali" },
  { path: "/produk", title: "Katalog Produk", group: "Produk", desc: "Tampilan produk Abon Sapi, Abon Ayam, dan daftar merek dapur" },
  { path: "/produk/abon-sapi", title: "Detail Abon Sapi", group: "Produk", desc: "Halaman rincian produk Abon Sapi Besuki" },
  { path: "/produk/abon-ayam", title: "Detail Abon Ayam", group: "Produk", desc: "Halaman rincian produk Abon Ayam Besuki" },
  { path: "/produk/kemasan", title: "Pilihan Kemasan", group: "Produk", desc: "Pouch berdiri, toples, sachet, dan curah PP 1 kg" },
  { path: "/maklon", title: "Layanan Maklon (OEM)", group: "Maklon", desc: "Penjelasan kerja sama OEM/White Label & simulasi merek kemasan" },
  { path: "/maklon/alur-kerja", title: "8 Tahap Alur Maklon", group: "Maklon", desc: "Tahapan kerja sama dari konsultasi sampai pengiriman" },
  { path: "/maklon/syarat", title: "Syarat & Persiapan Maklon", group: "Maklon", desc: "Daftar persiapan calon mitra pemilik merek" },
  { path: "/maklon/penawaran", title: "Formulir Penawaran Maklon", group: "Maklon", desc: "Halaman permintaan penawaran B2B" },
  { path: "/mitra-distribusi", title: "Mitra Distribusi & Reseller", group: "Maklon", desc: "Pendaftaran agen, grosir, dan jaringan toko oleh-oleh" },
  { path: "/berita", title: "Berita & Kegiatan", group: "Media & Kontak", desc: "Daftar artikel berita, kegiatan mitra, dan CSR" },
  { path: "/galeri", title: "Galeri Foto", group: "Media & Kontak", desc: "Mosaik dokumentasi foto dapur dan produk" },
  { path: "/faq", title: "Tanya Jawab (FAQ)", group: "Media & Kontak", desc: "Pertanyaan umum dan pertanyaan seputar maklon" },
  { path: "/karier", title: "Karier & Magang", group: "Media & Kontak", desc: "Budaya kerja, rekrutmen, dan program magang/PKL" },
  { path: "/hubungi-kami", title: "Hubungi Kami", group: "Media & Kontak", desc: "Kontak WhatsApp, email, dan formulir pesan langsung" },
];
