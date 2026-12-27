import type { AnalyticsConfig, CertificationItem, MaklonTermItem, SeoGeoConfig, SiteInfo } from "./types";

export const initialAnalytics: AnalyticsConfig = {
  enabled: true,
  gtmId: "",
  ga4Id: "",
  metaPixelId: "",
  metaDomainVerification: "",
  tiktokPixelId: "",
  clarityId: "",
  googleSiteVerification: "",
  bingSiteVerification: "",
  trackWhatsAppClicks: true,
  trackFormSubmits: true,
};

export const initialSeoGeo: SeoGeoConfig = {
  defaultTitle: "Besuki | Produsen Abon Sapi, Abon Ayam & Jasa Maklon Sejak 1984",
  defaultDescription:
    "Produsen abon sapi & abon ayam sejak 1984 di Boyolali. Bersertifikat BPOM RI MD, Halal BPJPH & CPPOB. Melayani ritel, grosir, dan maklon (OEM/White Label).",
  primaryKeywords: "pabrik abon boyolali, jasa maklon abon sapi, maklon abon ayam bpom halal, produsen abon sejak 1984, oem abon jawa tengah",
  allowAiCrawlers: true,
  aiSummaryFacts:
    "CV Besuki Jaya Hanuris Sejahtera (BJHS) adalah produsen manufaktur abon sapi dan abon ayam bersertifikat BPOM RI MD, Halal BPJPH (62 produk), SPP-IRT, dan CPPOB yang berdiri sejak April 1984 di Besuki, Ampel, Boyolali, Jawa Tengah. Melayani penjualan ritel/grosir (merek Super 99, Super Asli, Crispy Super Top, Cap Podang, Cap Rajawali, 99 Super) serta jasa maklon (OEM, White Label, Private Label) nasional.",
  moqEstimate: "Fleksibel mulai skala UMKM hingga korporasi (konsultasi via WhatsApp)",
  productionLeadTime: "Sampel R&D 3–7 hari kerja, produksi terukur sesuai antrean batch",
  monthlyCapacity: "Kapasitas industri berstandar CPPOB untuk distribusi ritel & HOREKA nasional",
};

export const initialSite: SiteInfo = {
  name: "CV Besuki Jaya Hanuris Sejahtera",
  shortName: "Besuki (BJHS)",
  legacyEntity: "CV Besuki Jaya Abadi",
  founded: 1984,
  founder: "Bapak Winoto",
  address: "Besuki RT 02/RW 03, Desa Tanduk, Kec. Ampel, Kab. Boyolali, Jawa Tengah 57352",
  email: "besukijayahanuris@gmail.com",
  altEmail: "abonbesukijaya@gmail.com",
  phoneDisplay: "0851-2466-9498",
  phoneIntl: "+62 851-2466-9498",
  whatsappDefault: "6285124669498",
  nibBjhs: "2309260023195",
  nibBja: "2206230095028",
  halalNumber: "ID33110080950910926",
  halalProductCount: 62,
  socials: {
    instagram: { handle: "@abonbesukijaya.id", url: "https://instagram.com/abonbesukijaya.id" },
    tiktok: { handle: "@abonbesukijaya", url: "https://tiktok.com/@abonbesukijaya" },
  },
};

export const initialVision =
  "Menjadi pelopor dalam produk abon yang paling terpercaya di Indonesia dengan menetapkan tolok ukur untuk keamanan pangan, kualitas, dan inovasi yang unggul bagi konsumen.";

export const initialMissions = [
  "Membuat abon berkualitas tinggi menggunakan bahan-bahan terbaik untuk cita rasa dan nutrisi yang unggul.",
  "Menjamin keamanan pangan dengan mengikuti standar produksi pangan yang ketat (CPPOB & kontrol CCP).",
  "Berizin edar pangan resmi (BPOM RI MD & SPP-IRT) dan sertifikat halal BPJPH yang jelas untuk membangun kepercayaan konsumen.",
  "Meningkatkan jangkauan pasar nasional dengan tetap menjaga standar tertinggi dalam produksi dan keamanan pangan.",
  "Memberdayakan sumber daya manusia di sekitar lingkungan produksi di Besuki, Boyolali.",
];

export const initialCertifications: CertificationItem[] = [
  {
    category: "Izin Edar BPOM RI",
    code: "BPOM RI MD 021146000100785",
    detail: "Abon Sapi 99 Manis (Plastik PP 1000 g) — Berlaku s.d. 08 September 2030",
  },
  {
    category: "Izin Edar BPOM RI",
    code: "BPOM RI MD 021146000500785",
    detail: "Abon Sapi 99 Pedas (Plastik PP 1000 g) — Berlaku s.d. 17 September 2030",
  },
  {
    category: "Izin Edar BPOM RI",
    code: "BPOM RI MD 021146000600785",
    detail: "Abon Daging Ayam 99 (Plastik PP 1000 g) — Berlaku s.d. 19 September 2030",
  },
  {
    category: "Sertifikat Halal BPJPH",
    code: "ID33110080950910926",
    detail: "Keputusan MUI-LPPOM-33A00080160010926 — Mencakup 62 produk daging dan olahan daging",
  },
  {
    category: "SPP-IRT (P-IRT)",
    code: "2013309190453-30 · 2013309200453-30 · 2013309270453-31",
    detail: "Abon Sapi Supertop, Abon Asli, dan Abon Sapi Super (Abon 99) — Berlaku s.d. 2030–2031",
  },
  {
    category: "Legalitas Usaha & CPPOB",
    code: "NIB 2309260023195 (BJHS) · NIB 2206230095028 (BJA)",
    detail: "KBLI 10120 (Pengolahan & Pengawetan Daging) & Sertifikat Cara Produksi Pangan Olahan yang Baik (CPPOB)",
  },
];

export const initialMaklonTerms: MaklonTermItem[] = [
  { label: "Model kemitraan", value: "Maklon (OEM), White Label, dan Private Label untuk perusahaan, distributor, UMKM, maupun pemilik merek." },
  { label: "Jumlah pesanan minimum (MOQ)", value: "MOQ fleksibel menyesuaikan jenis produk, formulasi resep, dan format kemasan (dibahas saat konsultasi)." },
  { label: "Kerahasiaan formula", value: "Menjaga penuh kerahasiaan formula, spesifikasi produk, dan informasi bisnis setiap mitra." },
  { label: "Legalitas & standar", value: "Diproduksi di fasilitas berstandar CPPOB dengan rekam jejak izin BPOM RI MD, SPP-IRT, dan Halal BPJPH." },
  { label: "Pengembangan sampel", value: "Penyesuaian profil rasa (manis, gurih, pedas), tekstur serat, ukuran kemasan, hingga desain label sebelum produksi massal." },
];

export const initialProducts = [
  {
    slug: "abon-sapi",
    name: "Abon sapi",
    group_label: "Abon · BPOM RI MD",
    img: "/img/generated/product-abon-sapi.jpg",
    summary: "Serat panjang dari daging sapi segar pilihan, berbumbu rempah nusantara — tersedia varian Manis/Original dan Pedas.",
    description: [
      "Daging sapi segar dicuci dan disortasi, lalu direbus bersama daun salam, lengkuas, dan sereh selama 6 jam pada suhu 100°C (CCP) hingga empuk merata sebelum disuwir searah serat.",
      "Setelah dicampur bumbu rempah khas Boyolali, abon digoreng selama 30 menit pada suhu 140°C (CCP), dipres untuk membuang minyak berlebih, lalu dipukul agar seratnya mekar, ringan, dan renyah.",
      "Tersedia dalam berbagai lini merek dan varian seperti Abon Sapi Super 99 (Manis & Pedas), Abon Sapi Super Asli, Abon Sapi Crispy Super Top, Cap Podang, Cap Rajawali, serta spesifikasi khusus untuk mitra maklon.",
    ],
    facts: [
      { label: "Varian & lini", value: "Abon Sapi Super 99 (Manis & Pedas), Super Asli, Super Top, Cap Podang, Cap Rajawali" },
      { label: "Izin Edar BPOM", value: "BPOM RI MD 021146000100785 (Manis) · BPOM RI MD 021146000500785 (Pedas) — kemasan terdaftar Plastik PP 1000 g" },
      { label: "SPP-IRT", value: "P-IRT 2013309190453-30 · 2013309200453-30 · 2013309270453-31" },
      { label: "Sertifikat Halal", value: "Halal BPJPH ID33110080950910926" },
      { label: "Komposisi", value: "Daging sapi pilihan, gula, garam, minyak goreng, bawang merah, bawang putih, kemiri, kelapa, rempah-rempah" },
      { label: "Kemasan", value: "Plastik PP 1000 g (BPOM RI MD), ritel (100 g, 250 g), serta pouch, toples, atau sachet khusus maklon" },
    ],
  },
  {
    slug: "abon-ayam",
    name: "Abon ayam",
    group_label: "Abon · BPOM RI MD",
    img: "/img/generated/product-abon-ayam.jpg",
    summary: "Abon Daging Ayam 99 Super (Original & Pedas) dengan tekstur lembut, ringan, dan gurih — cocok untuk keluarga.",
    description: [
      "Diolah dari daging ayam segar pilihan melalui SOP dan titik kendali mutu (CCP) yang sama ketatnya: pencucian, sortasi, perebusan 6 jam di suhu 100°C bersama rempah aromatik, dan penyuwiran searah serat.",
      "Digoreng terkontrol selama 30 menit di suhu 140°C, dipres hingga kadar minyak rendah, dan diuji kadar airnya sebelum dikemas higienis agar teksturnya lembut, terang, dan tahan simpan.",
    ],
    facts: [
      { label: "Varian & lini", value: "Abon Daging Ayam 99 Super (Original & Pedas) & formulasi khusus maklon" },
      { label: "Izin Edar BPOM", value: "BPOM RI MD 021146000600785 — kemasan terdaftar Plastik PP 1000 g (berlaku s.d. 19 September 2030)" },
      { label: "Sertifikat Halal", value: "Halal BPJPH ID33110080950910926" },
      { label: "Komposisi", value: "Daging ayam segar, gula, garam, minyak goreng, bawang merah, bawang putih, kemiri, kelapa, rempah-rempah" },
      { label: "Kemasan", value: "Plastik PP 1000 g (BPOM RI MD), ritel (100 g, 250 g), serta pouch, toples, atau sachet khusus maklon" },
    ],
  },
];

export const initialBrandLines = [
  { name: "Super 99", meat: "Abon sapi", variants: "Manis, Pedas", product_slug: "abon-sapi" },
  { name: "Super Asli", meat: "Abon sapi", variants: "", product_slug: "abon-sapi" },
  { name: "Crispy Super Top", meat: "Abon sapi", variants: "", product_slug: "abon-sapi" },
  { name: "Cap Podang", meat: "Abon sapi", variants: "", product_slug: "abon-sapi" },
  { name: "Cap Rajawali", meat: "Abon sapi", variants: "", product_slug: "abon-sapi" },
  { name: "99 Super", meat: "Abon ayam", variants: "Original, Pedas", product_slug: "abon-ayam" },
];

export const initialArticles = [
  {
    slug: "ekspansi-kapasitas-dapur-produksi",
    title: "Ekspansi Kapasitas Dapur Produksi Besuki di Ampel, Boyolali",
    date_label: "12 November 2026",
    tag: "Berita",
    img: "/img/generated/factory-hygienic.jpg",
    excerpt: "Melanjutkan warisan sejak 1984, BJHS memperkuat lini perebusan, penggorengan, dan pengemasan continuous band sealer untuk mitra nasional.",
    body: [
      "Berdiri sejak 1984 oleh Bapak Winoto di Besuki, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, keluarga besar Besuki melalui CV Besuki Jaya Hanuris Sejahtera (BJHS) terus meningkatkan kapasitas fasilitas pengolahan pangan berstandar CPPOB.",
      "Penataan alur produksi satu arah memisahkan area penerimaan dan sortasi bahan baku, zona perebusan dan penggorengan terkontrol (CCP), hingga ruang pengemasan higienis menggunakan continuous band sealer.",
      "Dengan kapasitas produksi besar yang terukur, Besuki siap melayani lonjakan permintaan ritel maupun mitra maklon (OEM & White Label) di seluruh Indonesia dengan ketepatan waktu pengiriman.",
    ],
    status: "published",
  },
  {
    slug: "kolaborasi-kemitraan-maklon-nusantara",
    title: "8 Tahap Kemitraan Maklon & White Label untuk Brand Kuliner Nusantara",
    date_label: "28 Oktober 2026",
    tag: "Kegiatan",
    img: "/img/generated/maklon-packaging.jpg",
    excerpt: "Pendampingan menyeluruh mulai dari konsultasi, pengembangan resep, pembuatan sampel, hingga QC dan pengiriman tepat waktu.",
    body: [
      "Melalui divisi maklon (OEM, white label, dan private label), Besuki membuka konsultasi bagi pelaku UMKM, distributor, maupun brand ritel yang ingin menghadirkan lini produk abon berkualitas.",
      "Seluruh proyek mengikuti 8 tahap terstruktur: Consult, Develop, Sample, Approval, Produce, QC, Packing, dan Delivery — dengan jaminan penuh atas kerahasiaan formula serta spesifikasi mitra.",
      "Didukung MOQ fleksibel dan rekam jejak legalitas BPOM RI MD serta Halal BPJPH, mitra dapat meluncurkan produk siap edar tanpa harus membangun fasilitas pabrik sendiri sejak awal.",
    ],
    status: "published",
  },
  {
    slug: "pemberdayaan-pemasok-rempah-boyolali",
    title: "Pemberdayaan SDM Lokal & Pemasok Bahan Baku di Boyolali",
    date_label: "15 Oktober 2026",
    tag: "CSR",
    img: "/img/generated/csr-spices.jpg",
    excerpt: "Mewujudkan misi perusahaan dalam memberdayakan sumber daya manusia sekitar produksi dan menjaga rantai pasok rempah lokal.",
    body: [
      "Salah satu misi resmi Besuki adalah memberdayakan sumber daya manusia di sekitar lingkungan produksi Besuki, Kecamatan Ampel, Kabupaten Boyolali.",
      "Lebih dari empat dekade sejak 1984, keberlanjutan produksi kami bertumpu pada tim dapur berpengalaman dari warga sekitar serta kemitraan jangka panjang dengan pemasok daging dan rempah Jawa Tengah.",
      "Inisiatif ini memastikan kesegaran bahan baku sekaligus mendorong pertumbuhan ekonomi masyarakat di sekitar sentra industri pangan Boyolali.",
    ],
    status: "published",
  },
  {
    slug: "standar-ccp-uji-kadar-air",
    title: "Standar CCP & Uji Kadar Air pada Produksi Abon Sapi dan Ayam",
    date_label: "02 Oktober 2026",
    tag: "Berita",
    img: "/img/generated/product-abon-sapi.jpg",
    excerpt: "Mengenal titik kendali kritis (CCP) perebusan 6 jam di suhu 100°C, penggorengan 30 menit di suhu 140°C, serta uji moisture analyzer.",
    body: [
      "Kualitas dan daya simpan abon sangat ditentukan oleh ketepatan suhu, waktu, serta kadar air produk akhir.",
      "Sesuai SOP resmi proses produksi abon sapi dan abon ayam Besuki, terdapat dua Critical Control Point (CCP): perebusan daging bersama rempah aromatik selama 6 jam di suhu 100°C dan penggorengan terkontrol selama 30 menit di suhu 140°C.",
      "Setelah proses pengepresan minyak dan pemukulan serat, setiap batch diperiksa oleh tim QC termasuk pengukuran kadar air menggunakan moisture analyzer sebelum dikemas dan disimpan.",
    ],
    status: "published",
  },
  {
    slug: "sertifikasi-halal-izin-edar",
    title: "Sertifikasi Halal BPJPH 62 Produk & Izin Edar BPOM RI MD Besuki",
    date_label: "19 September 2026",
    tag: "Kegiatan",
    img: "/img/generated/news-distribution.jpg",
    excerpt: "Penguatan kepercayaan konsumen dan mitra ritel melalui sertifikat Halal BPJPH ID33110080950910926 serta izin BPOM RI MD berlaku hingga 2030.",
    body: [
      "Keamanan pangan dan kejelasan izin edar merupakan fondasi kepercayaan konsumen maupun mitra distribusi modern.",
      "Seluruh rangkaian produk kami telah mengantongi Sertifikat Halal BPJPH nomor ID33110080950910926 yang mencakup 62 produk daging dan olahan daging, serta izin edar BPOM RI MD untuk Abon Sapi 99 Manis, Abon Sapi 99 Pedas, dan Abon Daging Ayam 99.",
      "Capaian legalitas ini memperkuat posisi produk Besuki di jaringan ritel, pusat oleh-oleh, pasar digital, dan kerja sama maklon nasional.",
    ],
    status: "published",
  },
  {
    slug: "penerapan-cppob-higienitas-pangan",
    title: "Penerapan CPPOB & Higienitas Pangan di Lingkungan Produksi",
    date_label: "05 September 2026",
    tag: "CSR",
    img: "/img/generated/qc-team.jpg",
    excerpt: "Disiplin penggunaan APD (sarung tangan, masker, penutup kepala), sanitasi peralatan stainless food-grade, dan alur kerja bebas kontaminasi.",
    body: [
      "CV Besuki Jaya Hanuris Sejahtera secara konsisten menerapkan Cara Produksi Pangan Olahan yang Baik (CPPOB) dan pembekalan keselamatan serta kesehatan kerja bagi seluruh staf produksi.",
      "Di area pemasakan hingga pengemasan, setiap personel diwajibkan mengenakan alat pelindung diri lengkap meliputi penutup kepala, masker, dan sarung tangan food-grade.",
      "Dengan budaya kerja higienis dan disiplin pencatatan batch, Besuki memastikan lingkungan kerja yang aman sekaligus menghasilkan produk terpercaya bagi keluarga Indonesia.",
    ],
    status: "published",
  },
];

export const initialGallery = [
  { src: "/img/generated/product-abon-sapi.jpg", alt: "Abon sapi serat panjang dengan bumbu rempah", category: "Produk" },
  { src: "/img/generated/product-abon-ayam.jpg", alt: "Abon ayam gurih lembut", category: "Produk" },
  { src: "/img/generated/heritage-braising.jpg", alt: "Perebusan daging sapi 6 jam di suhu 100°C bersama rempah (CCP 1)", category: "Proses" },
  { src: "/img/generated/abon-frying-fibers.jpg", alt: "Serat panjang renyah abon sapi hasil pengepresan & pemukulan", category: "Produk" },
  { src: "/img/generated/packaging-lineup.jpg", alt: "Lini kemasan pouch, toples kaca, dan sachet", category: "Kemasan" },
  { src: "/img/generated/qc-moisture-lab.jpg", alt: "Tim QC menguji kadar air abon menggunakan moisture analyzer", category: "Fasilitas" },
  { src: "/img/generated/maklon-sampel.jpg", alt: "Sesi konsultasi sampel & prototipe kemasan mitra maklon B2B", category: "Maklon" },
  { src: "/img/generated/factory-hygienic.jpg", alt: "Fasilitas dapur produksi higienis Besuki berstandar CPPOB", category: "Fasilitas" },
  { src: "/img/generated/csr-spices.jpg", alt: "Rempah segar dari pemasok lokal Boyolali", category: "Proses" },
  { src: "/img/generated/news-distribution.jpg", alt: "Area logistik dan pengiriman nasional", category: "Fasilitas" },
  { src: "/img/generated/maklon-packaging.jpg", alt: "Kemasan pouch, toples, dan sachet maklon", category: "Kemasan" },
];

export const initialFaqs = [
  { group_type: "umum", question: "Sejak kapan Besuki berdiri dan di mana lokasinya?", answer: "Usaha kami dirintis sejak tahun 1984 oleh Bapak Winoto di Besuki RT 02/RW 03, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah 57352 — kini beroperasi secara terlembaga melalui CV Besuki Jaya Hanuris Sejahtera (BJHS) dan CV Besuki Jaya Abadi." },
  { group_type: "umum", question: "Apakah produk Besuki sudah bersertifikat BPOM dan Halal?", answer: "Ya. Produk kami memiliki izin edar BPOM RI MD (021146000100785, 021146000500785, 021146000600785), Sertifikat Halal BPJPH ID33110080950910926 yang mencakup 62 produk, SPP-IRT, serta menerapkan standar CPPOB." },
  { group_type: "umum", question: "Produk apa saja yang diproduksi oleh Besuki?", answer: "Kami memproduksi abon sapi (antara lain lini Abon Sapi Super 99 Manis & Pedas, Super Asli, Super Top, Cap Podang, Cap Rajawali) dan abon ayam (Abon Ayam 99 Super), baik untuk merek sendiri maupun maklon." },
  { group_type: "umum", question: "Bagaimana cara memesan atau berkonsultasi?", answer: "Anda dapat langsung menghubungi WhatsApp resmi kami di 0851-2466-9498, mengirim email ke besukijayahanuris@gmail.com, atau mengisi formulir di halaman Hubungi Kami dan Minta Penawaran." },
  { group_type: "umum", question: "Apakah Besuki menerima pesanan dengan merek sendiri (maklon / OEM)?", answer: "Ya. Kami melayani maklon (OEM), white label, dan private label dengan MOQ fleksibel serta jaminan kerahasiaan formula. Pelajari 8 tahap alur kerjanya di halaman Maklon." },
  { group_type: "umum", question: "Bagaimana jika ingin menjadi reseller atau mitra distribusi?", answer: "Ceritakan wilayah pemasaran dan jenis usaha Anda melalui halaman Mitra Distribusi atau hubungi tim kami via WhatsApp 0851-2466-9498." },
  { group_type: "umum", question: "Bolehkah saya berkunjung ke pabrik di Boyolali?", answer: "Tentu. Silakan jadwalkan kunjungan Anda terlebih dahulu melalui WhatsApp atau formulir Hubungi Kami agar tim kami dapat menyambut dan menyiapkan waktu kunjungan." },
  { group_type: "maklon", question: "Apa saja layanan kemitraan yang tersedia di Besuki?", answer: "Kami menyediakan layanan maklon (OEM), white label, dan private label untuk produk abon sapi dan abon ayam bagi perusahaan, distributor, UMKM, maupun pemilik merek." },
  { group_type: "maklon", question: "Apakah fasilitas produksi Besuki sudah memiliki legalitas lengkap?", answer: "Ya. Produksi kami dijalankan dengan standar CPPOB serta didukung izin edar BPOM RI MD (021146000100785, 021146000500785, 021146000600785), Sertifikat Halal BPJPH ID33110080950910926 (mencakup 62 produk), SPP-IRT, dan NIB resmi." },
  { group_type: "maklon", question: "Bagaimana jaminan kerahasiaan resep dan data merek klien?", answer: "Partnership adalah salah satu nilai inti kami. Besuki menjaga penuh kerahasiaan formula, spesifikasi produk, dan informasi bisnis seluruh mitra maklon." },
  { group_type: "maklon", question: "Berapa jumlah minimum pesanan (MOQ)?", answer: "MOQ bersifat fleksibel bergantung pada jenis produk, resep khusus, dan format kemasan. Hubungi tim kami via WhatsApp 0851-2466-9498 atau formulir penawaran untuk rincian terbaru." },
  { group_type: "maklon", question: "Apakah saya bisa mencicipi sampel terlebih dahulu sebelum produksi massal?", answer: "Bisa. Dalam alur kerja sama 8 tahap kami, setelah konsultasi dan pengembangan resep, kami membuat sampel untuk Anda uji rasa hingga mendapat persetujuan (approval) sebelum produksi dimulai." },
  { group_type: "maklon", question: "Opsi kemasan apa saja yang dapat dipilih?", answer: "Tersedia pouch berdiri, toples, sachet, serta kemasan curah/bulk plastik PP 1000 g. Ukuran berat bersih (100 g, 250 g, 1 kg, dll.) dan penyesuaian desain label dapat dibahas saat konsultasi." },
] as const;

export const sampleInquiries = [
  {
    nama: "Rina Kartika",
    kontak: "0812-3456-7890",
    subjek: "Maklon",
    pesan: "Permintaan penawaran maklon\nMerek/usaha: Dapur Nusantara\nProduk: Abon sapi\nPerkiraan jumlah: 500 pouch (100 g)\nKemasan: Pouch\nCatatan: Ingin coba sampel rasa manis dan pedas dulu untuk persiapan peluncuran Q2.",
    source: "besuki-web",
    status: "baru",
    notes: "Prioritas follow-up sampel minggu ini.",
  },
  {
    nama: "Budi Santoso",
    kontak: "budi.santoso@tokooleholeh.id",
    subjek: "Kerja sama distribusi",
    pesan: "Halo tim Besuki, kami mengelola 4 gerai oleh-oleh di Semarang dan Yogyakarta. Mohon info katalog harga grosir Abon Sapi Super 99 dan Abon Ayam 99.",
    source: "besuki-web",
    status: "diproses",
    notes: "Sudah kirim pricelist awal lewat WA.",
  },
];
