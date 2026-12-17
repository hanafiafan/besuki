// Data profil perusahaan, produk, berita, karir, tata kelola, dan keberlanjutan CV Besuki Jaya Hanuris Sejahtera.
export const site = {
  name: "CV Besuki Jaya Hanuris Sejahtera",
  shortName: "Besuki (BJHS)",
  address: "Jl. Besuki RT 02/RW 03, Dukuh Besuki, Desa Tanduk, Kec. Ampel, Kab. Boyolali, Jawa Tengah 57352",
};

export const heroFacts = [
  { value: "3 Lini", label: "Abon & Dendeng" },
  { value: "4 Tahap", label: "Kontrol Mutu" },
  { value: "Maklon", label: "Mitra OEM Nasional" },
];

export const companyMetrics = [
  { value: "100%", label: "Bahan Baku Terkurasi", desc: "Daging sapi & ayam pilihan serta rempah nusantara" },
  { value: "4 Tahap", label: "Kontrol Mutu Terukur", desc: "Perebusan, racik bumbu, pengepresan, hingga pengemasan" },
  { value: "3 Format", label: "Kemasan Fleksibel", desc: "Pouch, toples, dan sachet untuk ritel maupun maklon" },
  { value: "Nasional", label: "Jangkauan Distribusi", desc: "Melayani ritel modern, grosir, digital, dan mitra OEM" },
];

export const categories = [
  { label: "Abon sapi", href: "/produk/abon-sapi", img: "/img/generated/product-abon-sapi.jpg" },
  { label: "Abon ayam", href: "/produk/abon-ayam", img: "/img/generated/product-abon-ayam.jpg" },
  { label: "Dendeng", href: "/produk/dendeng", img: "/img/generated/product-dendeng.jpg" },
  { label: "Maklon", href: "/maklon", img: "/img/generated/maklon-packaging.jpg" },
];

export const products = [
  { name: "Abon sapi", text: "Serat panjang dari daging sapi pilihan, berbumbu rempah nusantara.", img: "/img/generated/product-abon-sapi.jpg" },
  { name: "Abon ayam", text: "Tekstur lebih ringan dan lembut, cocok untuk hidangan keluarga.", img: "/img/generated/product-abon-ayam.jpg" },
  { name: "Dendeng", text: "Irisan daging sapi berbumbu manis-gurih, digoreng kering dan renyah.", img: "/img/generated/product-dendeng.jpg" },
];

export const kitchen = [
  { label: "Pilih bahan", img: "/img/generated/csr-spices.jpg" },
  { label: "Rebus dan suwir", img: "/img/proses.jpg" },
  { label: "Bumbui", img: "/img/bumbu.jpg" },
  { label: "Goreng dan pres", img: "/img/generated/factory-hygienic.jpg" },
  { label: "Kemas", img: "/img/generated/maklon-packaging.jpg" },
  { label: "Kirim", img: "/img/generated/news-distribution.jpg" },
];

export const maklonStickers = [
  { label: "Konsultasi", bg: "bg-cobalt text-white", pos: "left-[4%] top-[6%] -rotate-6" },
  { label: "Sampel", bg: "bg-amber text-navy-deep", pos: "right-[6%] top-[12%] rotate-6" },
  { label: "Pouch", bg: "bg-navy text-white", pos: "left-[30%] top-[30%] rotate-3" },
  { label: "Produksi", bg: "bg-brick text-white", pos: "right-[10%] top-[40%] -rotate-3" },
  { label: "Toples", bg: "bg-amber-soft text-navy-deep", pos: "left-[6%] top-[52%] rotate-6" },
  { label: "Sachet", bg: "bg-cobalt text-white", pos: "left-[40%] top-[62%] -rotate-6" },
  { label: "Pengiriman", bg: "bg-navy text-white", pos: "right-[4%] bottom-[6%] rotate-3" },
];

export const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, "");
export const waLink = (text: string) => (whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}` : "");

export const productList = [
  {
    slug: "abon-sapi",
    name: "Abon sapi",
    group: "Abon",
    img: "/img/generated/product-abon-sapi.jpg",
    text: "Serat panjang dari daging sapi, berbumbu rempah.",
    long: [
      "Daging sapi direbus pelan sampai empuk, disuwir searah serat, lalu dibumbui dan digoreng sambil diaduk sampai kering merata.",
      "Hasilnya serat yang panjang, ringan, dan gurih. Cocok untuk nasi hangat, bubur, roti, atau camilan.",
    ],
    facts: [
      { label: "Bahan utama", value: "Daging sapi pilihan" },
      { label: "Kemasan", value: "Pouch, toples, atau sachet" },
    ],
  },
  {
    slug: "abon-ayam",
    name: "Abon ayam",
    group: "Abon",
    img: "/img/generated/product-abon-ayam.jpg",
    text: "Lebih ringan dan lembut, dari daging ayam pilihan.",
    long: [
      "Diolah dengan tahap yang sama seperti abon sapi: direbus, disuwir, dibumbui, digoreng, lalu dipres untuk mengurangi minyak.",
      "Teksturnya lebih lembut dan warnanya lebih terang, disukai anak-anak hingga dewasa.",
    ],
    facts: [
      { label: "Bahan utama", value: "Daging ayam pilihan" },
      { label: "Kemasan", value: "Pouch, toples, atau sachet" },
    ],
  },
  {
    slug: "dendeng",
    name: "Dendeng",
    group: "Dendeng",
    img: "/img/generated/product-dendeng.jpg",
    text: "Irisan daging berbumbu, digoreng sampai kering.",
    long: [
      "Irisan daging dibumbui rempah khas Jawa Tengah lalu digoreng sampai kering dan renyah di luar.",
      "Cocok sebagai lauk praktis, teman nasi hangat, bekal perjalanan, atau oleh-oleh.",
    ],
    facts: [
      { label: "Bahan utama", value: "Daging sapi pilihan" },
      { label: "Kemasan", value: "Pouch, toples, atau sachet" },
    ],
  },
];

export const packaging = [
  { name: "Pouch", img: "/img/kemasan-1.jpg" },
  { name: "Toples", img: "/img/kemasan-2.jpg" },
  { name: "Sachet", img: "/img/kemasan-3.jpg" },
];

export const maklonTerms = [
  { label: "Jumlah pesanan minimum", value: "Fleksibel sesuai varian produk dan format kemasan (dibahas saat konsultasi awal)." },
  { label: "Waktu produksi", value: "Estimasi 14–21 hari kerja setelah persetujuan sampel dan desain kemasan." },
  { label: "Sampel & R&D", value: "Penyusunan resep, uji rasa, dan penyesuaian tekstur hingga disepakati mitra." },
];

export const faqs = [
  { q: "Apa itu maklon?", a: "Besuki memproduksi abon atau dendeng untuk dijual dengan merek Anda. Anda mengurus nama dan pasarnya, kami mengurus resep, produksi, dan kemasan." },
  { q: "Produk apa saja yang bisa dimaklonkan?", a: "Saat ini abon sapi, abon ayam, dan dendeng. Kebutuhan lain bisa Anda tanyakan lewat formulir kontak." },
  { q: "Berapa jumlah minimum pesanan?", a: "Tergantung produk dan kemasan. Hubungi kami untuk angka terbaru." },
  { q: "Apakah saya bisa mencicipi sampel dulu?", a: "Bisa. Kami menyusun resep, Anda mencicipi, lalu kita sepakati sebelum produksi." },
  { q: "Kemasan apa yang tersedia?", a: "Pouch, toples, dan sachet. Ukuran dan desain dibahas saat konsultasi." },
];

export const articles = [
  {
    slug: "ekspansi-kapasitas-dapur-produksi",
    title: "Ekspansi Kapasitas Dapur Produksi Besuki di Ampel, Boyolali",
    date: "12 November 2026",
    tag: "Berita",
    img: "/img/generated/factory-hygienic.jpg",
    text: "BJHS memperkuat lini perebusan, penggorengan, dan pengepresan minyak untuk menjawab permintaan mitra maklon dan ritel nasional.",
    body: [
      "CV Besuki Jaya Hanuris Sejahtera (Besuki) terus melakukan pembaruan fasilitas pengolahan pangan di Dukuh Besuki, Kecamatan Ampel, Kabupaten Boyolali guna meningkatkan kapasitas produksi harian tanpa mengurangi ketelitian mutu.",
      "Penataan alur produksi satu arah (one-way flow) memisahkan area bahan baku mentah, area pemasakan, hingga ruang pengemasan akhir agar standar higienitas tetap terjaga.",
      "Dengan kapasitas yang lebih terukur, Besuki siap melayani lonjakan permintaan musiman sekaligus membuka peluang kemitraan maklon baru bagi pelaku usaha kuliner di seluruh Indonesia.",
    ],
  },
  {
    slug: "kolaborasi-kemitraan-maklon-nusantara",
    title: "Kolaborasi Kemitraan Maklon untuk Brand Kuliner Nusantara",
    date: "28 Oktober 2026",
    tag: "Kegiatan",
    img: "/img/generated/maklon-packaging.jpg",
    text: "Program pendampingan formulasi resep hingga desain kemasan pouch dan toples bagi UMKM serta brand ritel.",
    body: [
      "Melalui divisi maklon (contract manufacturing), Besuki menyelenggarakan sesi konsultasi terbuka bagi pemilik merek makanan yang ingin memperluas lini produk siap santap.",
      "Tim R&D Besuki mendampingi mitra mulai dari penyesuaian kerenyahan serat, profil rasa manis-gurih atau pedas rempah, hingga pemilihan kemasan ekonomis maupun premium.",
      "Pendekatan kolaboratif ini membantu mitra mempercepat peluncuran produk ke pasar tanpa harus berinvestasi pada infrastruktur pabrik sejak awal.",
    ],
  },
  {
    slug: "pemberdayaan-pemasok-rempah-boyolali",
    title: "Pemberdayaan Pemasok Rempah & Peternak Lokal Boyolali",
    date: "15 Oktober 2026",
    tag: "CSR",
    img: "/img/generated/csr-spices.jpg",
    text: "Komitmen keberlanjutan Besuki dalam menyerap hasil bumi dan menjaga rantai pasok bahan baku segar bersama mitra lokal.",
    body: [
      "Keberlanjutan bisnis Besuki bertumpu pada hubungan jangka panjang dengan para pemasok lokal di sekitar Boyolali dan wilayah Jawa Tengah.",
      "Melalui standarisasi kualitas bahan baku yang jelas dan pendampingan pascapanen, mitra pemasok memperoleh kepastian serapan volume produksi secara berkala.",
      "Inisiatif ini menjaga kesegaran bahan baku sekaligus mendorong pertumbuhan ekonomi masyarakat di sekitar sentra industri pangan Dukuh Besuki.",
    ],
  },
  {
    slug: "kontrol-mutu-4-tahap-abon",
    title: "Penerapan 4 Tahap Kontrol Mutu pada Produksi Abon Sapi & Ayam",
    date: "02 Oktober 2026",
    tag: "Berita",
    img: "/img/generated/product-abon-sapi.jpg",
    text: "Mengenal proses perebusan, penyuwiran serat, pemasakan bumbu, hingga pengepresan minyak yang menentukan daya simpan abon.",
    body: [
      "Kualitas abon tidak hanya ditentukan oleh bahan dagingnya, tetapi juga ketepatan teknik pengolahan di setiap tahapan.",
      "Proses pengepresan minyak pasca penggorengan memegang peranan penting untuk menekan kadar minyak berlebih sehingga tekstur abon tetap kering, ringan, dan tidak mudah tengik.",
      "Di Besuki, setiap batch dicatat dan diperiksa parameter suhu serta kelembapannya sebelum masuk ke tahap penimbangan dan penyegelan kemasan.",
    ],
  },
  {
    slug: "temu-mitra-ritel-distribusi-jateng",
    title: "Partisipasi Besuki dalam Temu Mitra Ritel & Distribusi Jawa Tengah",
    date: "19 September 2026",
    tag: "Kegiatan",
    img: "/img/generated/news-distribution.jpg",
    text: "Memperluas jaringan distributor dan agen resmi guna memastikan ketersediaan produk olahan daging Besuki di berbagai kota.",
    body: [
      "Tim pemasaran dan distribusi Besuki berpartisipasi dalam forum temu mitra ritel dan distributor regional Jawa Tengah untuk menjajaki perluasan titik penjualan.",
      "Besuki memamerkan rangkaian kemasan ritel praktis serta format kemasan grosir yang dirancang tahan benturan selama pengiriman antarprovinsi.",
      "Langkah ini memperkuat kehadiran produk di pasar modern, pusat oleh-oleh, dan kanal digital.",
    ],
  },
  {
    slug: "pelatihan-k3l-higienitas-pangan",
    title: "Pelatihan Keselamatan Kerja & Higienitas Pangan (K3L) Karyawan",
    date: "05 September 2026",
    tag: "CSR",
    img: "/img/generated/qc-team.jpg",
    text: "Penyegaran rutin standar penggunaan alat pelindung diri, sanitasi area kerja, dan penanganan bahan pangan aman bagi tim produksi.",
    body: [
      "CV Besuki Jaya Hanuris Sejahtera secara berkala menyelenggarakan pelatihan K3L (Keselamatan, Kesehatan Kerja, dan Lingkungan) serta praktik higiene sanitasi bagi seluruh staf.",
      "Materi pelatihan meliputi prosedur pencucian peralatan food-grade, pengelolaan suhu ruang kerja, serta pencegahan kontaminasi silang.",
      "Dengan budaya kerja yang disiplin dan peduli keselamatan, Besuki memastikan lingkungan kerja yang aman sekaligus menghasilkan produk terpercaya.",
    ],
  },
];

export const news = articles;

export const subjects = ["Pertanyaan produk", "Maklon", "Kerja sama distribusi", "Karier", "Lainnya"];

export const maklonSteps = [
  { title: "Konsultasi", text: "Ceritakan produk, pasar, dan jumlah yang Anda rencanakan." },
  { title: "Sampel", text: "Kami susun resep, Anda cicip, lalu kita sepakati." },
  { title: "Produksi", text: "Diproduksi sesuai spesifikasi dan kemasan yang disetujui." },
  { title: "Pengiriman", text: "Pesanan dikirim ke lokasi Anda." },
];

export const stages = [
  { title: "Rebus dan suwir", text: "Daging pilihan direbus pelan sampai empuk, lalu disuwir searah serat supaya helainya panjang dan ringan.", points: ["Perebusan pelan agar daging empuk", "Penyuwiran searah serat, bukan dicincang"], img: "/img/proses.jpg" },
  { title: "Bumbui", text: "Serat dicampur bumbu dan rempah dengan takaran yang sama di setiap batch.", points: ["Bumbu dan rempah ditakar", "Takaran konsisten antar-batch"], img: "/img/generated/csr-spices.jpg" },
  { title: "Goreng dan pres", text: "Diaduk terus sampai kering merata, lalu dipres untuk membuang minyak berlebih.", points: ["Penggorengan sambil diaduk", "Pengepresan agar renyah dan tahan simpan"], img: "/img/generated/factory-hygienic.jpg" },
  { title: "Kemas dan periksa", text: "Ditimbang, dimasukkan ke pouch, toples, atau sachet, lalu diperiksa sebelum dikirim.", points: ["Penimbangan sesuai ukuran kemasan", "Pemeriksaan mutu sebelum pengiriman"], img: "/img/generated/maklon-packaging.jpg" },
];

export const facilities = [
  { title: "Dapur pengolahan higienis", text: "Meja kerja dan ketel stainless food-grade dengan kontrol suhu pemasakan dan pengepresan minyak.", img: "/img/generated/factory-hygienic.jpg" },
  { title: "Laboratorium & QC pangan", text: "Pemeriksaan bahan baku masuk, uji organoleptik sampel, dan verifikasi kerapatan segel kemasan.", img: "/img/generated/qc-team.jpg" },
  { title: "Gudang & logistik pengiriman", text: "Penyimpanan FIFO/FEFO dan pengemasan karton di atas palet siap kirim ke seluruh Indonesia.", img: "/img/generated/news-distribution.jpg" },
];

export const packagingInfo = [
  { name: "Pouch", img: "/img/generated/maklon-packaging.jpg", text: "Kemasan lentur yang bisa berdiri. Praktis untuk dipajang di rak ritel dan dibawa." },
  { name: "Toples", img: "/img/kemasan-2.jpg", text: "Toples bertutup rapat. Cocok untuk oleh-oleh, hampers, dan kemasan keluarga." },
  { name: "Sachet", img: "/img/kemasan-3.jpg", text: "Porsi kecil sekali saji. Cocok untuk bekal perjalanan, katering, dan produk uji coba." },
];

export const stepDetails = [
  { title: "Konsultasi", you: "Sampaikan produk, pasar yang dituju, dan perkiraan jumlah.", we: "Mencatat kebutuhan dan menjelaskan pilihan produk dan kemasan." },
  { title: "Sampel", you: "Mencicipi sampel dan memberi masukan.", we: "Menyusun resep dan membuat sampel sampai Anda puas." },
  { title: "Produksi", you: "Menyetujui spesifikasi dan kemasan.", we: "Memproduksi sesuai kesepakatan di dapur kami." },
  { title: "Pengiriman", you: "Menentukan alamat tujuan.", we: "Mengemas rapi dan mengirim pesanan." },
];

export const prepare = [
  "Nama merek (atau rencana nama)",
  "Jenis produk: abon sapi, abon ayam, atau dendeng",
  "Perkiraan jumlah pesanan",
  "Jenis kemasan: pouch, toples, atau sachet",
  "Desain atau rencana label kemasan",
  "Wilayah dan target pasar",
];

export const generalFaqs = [
  { q: "Di mana Besuki berada?", a: "Di Dukuh Besuki, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah." },
  { q: "Produk apa saja yang tersedia?", a: "Abon sapi, abon ayam, dan dendeng." },
  { q: "Bagaimana cara memesan?", a: "Kirim pesan lewat halaman Hubungi Kami atau WhatsApp bila tersedia. Tim kami akan membalas dengan informasi pemesanan." },
  { q: "Apakah Besuki menerima pesanan dengan merek sendiri?", a: "Ya. Layanan maklon kami memproduksi abon dan dendeng untuk merek Anda. Lihat halaman Maklon." },
  { q: "Bagaimana jika ingin menjual produk Besuki?", a: "Ceritakan wilayah dan jenis usaha Anda lewat halaman Mitra Distribusi." },
  { q: "Bolehkah saya berkunjung ke dapur?", a: "Silakan hubungi kami lebih dulu agar kami dapat menyiapkan waktunya." },
];

export const gallery = [
  { src: "/img/generated/product-abon-sapi.jpg", alt: "Abon sapi serat panjang dengan bumbu rempah" },
  { src: "/img/generated/product-abon-ayam.jpg", alt: "Abon ayam gurih lembut" },
  { src: "/img/generated/product-dendeng.jpg", alt: "Dendeng sapi berbumbu khas Jawa Tengah" },
  { src: "/img/generated/factory-hygienic.jpg", alt: "Fasilitas dapur produksi higienis Besuki" },
  { src: "/img/generated/qc-team.jpg", alt: "Tim Quality Control memeriksa sampel produk" },
  { src: "/img/generated/maklon-packaging.jpg", alt: "Kemasan pouch, toples, dan sachet maklon" },
  { src: "/img/generated/csr-spices.jpg", alt: "Rempah segar dari pemasok lokal Boyolali" },
  { src: "/img/generated/news-distribution.jpg", alt: "Area logistik dan pengiriman nasional" },
  { src: "/img/proses.jpg", alt: "Menyuwir daging rebus searah serat" },
  { src: "/img/dapur.jpg", alt: "Proses penggorengan dan pengeringan abon" },
  { src: "/img/kemasan-2.jpg", alt: "Abon dalam kemasan toples" },
  { src: "/img/serat.jpg", alt: "Tekstur serat panjang abon Besuki" },
];

export const milestones = [
  { year: "Akar Tradisi", title: "Sentra Pangan Dukuh Besuki", text: "Berangkat dari keahlian masyarakat Dukuh Besuki, Kecamatan Ampel, Boyolali dalam mengolah daging sapi dan ayam menjadi abon serta dendeng." },
  { year: "Pelembagaan", title: "Berdirinya CV Besuki Jaya Hanuris Sejahtera", text: "Transformasi usaha menjadi entitas manufaktur pangan terstruktur (BJHS) dengan tata kelola produksi dan pencatatan mutu yang rapi." },
  { year: "Ekspansi Lini", title: "Merek Mandiri & Layanan Maklon", text: "Membuka layanan manufaktur kontrak (maklon) dengan variasi kemasan pouch, toples, dan sachet bagi brand kuliner mitra." },
  { year: "Saat Ini", title: "Produsen Pangan Olahan Nasional", text: "Memperkuat standar higienitas fasilitas, memperluas distribusi ritel dan digital, serta membangun ekosistem kemitraan berkelanjutan." },
];

export const governancePillars = [
  { title: "Transparansi & Ketertelusuran", desc: "Setiap batch produksi memiliki catatan asal bahan baku, tanggal pengolahan, dan hasil pemeriksaan mutu." },
  { title: "Akuntabilitas Kemitraan", desc: "Perjanjian maklon dan distribusi disusun tertulis dengan parameter spesifikasi, SLA pengiriman, dan kerahasiaan formula." },
  { title: "Manajemen Risiko Pangan", desc: "Pengendalian kontaminasi silang, diversifikasi pemasok lokal, dan pemeliharaan preventif peralatan produksi." },
  { title: "Kebijakan K3L & Keberlanjutan", desc: "Kewajiban APD di zona dapur, sanitasi peralatan food-grade, dan pengelolaan limbah organik serta minyak sisa pakai." },
];

export const careerBenefits = [
  { title: "Budaya Kerja Kolaboratif", text: "Menggabungkan nilai kekeluargaan Boyolali dengan sistem manufaktur pangan yang terstruktur dan profesional." },
  { title: "Pelatihan Mutu & K3L", text: "Pembekalan berkala mengenai keamanan pangan (GMP/CPPOB), sanitasi dapur, dan keselamatan kerja." },
  { title: "Kesejahteraan & Apresiasi", text: "Kompensasi kompetitif, jaminan perlindungan ketenagakerjaan, dan apresiasi atas kinerja tim." },
  { title: "Program Magang & Vokasi", text: "Ruang belajar langsung di industri pangan bagi siswa SMK dan mahasiswa Jawa Tengah." },
];

export const jobs = [
  { id: "qc-staff", title: "Staff Quality Control (QC) Pangan", dept: "Quality & Produksi", type: "Penuh Waktu", loc: "Ampel, Boyolali", summary: "Memastikan bahan baku, proses pemasakan, hingga produk akhir memenuhi standar mutu dan higienitas perusahaan." },
  { id: "prod-operator", title: "Operator Produksi & Pengemasan", dept: "Quality & Produksi", type: "Penuh Waktu", loc: "Ampel, Boyolali", summary: "Menjalankan proses pengolahan, penimbangan presisi, dan pengemasan abon serta dendeng sesuai SOP harian." },
  { id: "b2b-maklon", title: "Account Executive B2B & Maklon", dept: "Pemasaran & Penjualan", type: "Penuh Waktu", loc: "Boyolali / Hybrid", summary: "Mengelola prospek mitra maklon, distributor, dan pelanggan grosir dari tahap konsultasi hingga kontrak." },
  { id: "digital-mkt", title: "Digital Marketing & Social Media", dept: "Pemasaran & Penjualan", type: "Penuh Waktu", loc: "Boyolali / Solo Raya", summary: "Merancang konten kreatif, mengelola kanal media sosial, dan mengoptimalkan kampanye merek mandiri." },
  { id: "warehouse-log", title: "Staff Gudang & Logistik", dept: "Supply Chain", type: "Penuh Waktu", loc: "Ampel, Boyolali", summary: "Mengelola stok bahan baku dan barang jadi (FIFO/FEFO) serta koordinasi pengiriman ekspedisi." },
  { id: "magang-pkl", title: "Program Magang & PKL Mahasiswa / SMK", dept: "Program Magang", type: "Magang (3–6 Bulan)", loc: "Ampel, Boyolali", summary: "Praktik industri langsung di lini pengolahan pangan, QC laboratorium, atau pemasaran digital." },
];

export const tagSlug = (tag: string) => tag.toLowerCase();
