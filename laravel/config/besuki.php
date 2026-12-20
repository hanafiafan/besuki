<?php

return [
    'name' => 'CV Besuki Jaya Hanuris Sejahtera',
    'short_name' => 'Besuki (BJHS)',
    'legacy_entity' => 'CV Besuki Jaya Abadi',
    'founded' => 1984,
    'founder' => 'Bapak Winoto',
    'address' => 'Dukuh Besuki RT 02/RW 03, Desa Tanduk, Kec. Ampel, Kab. Boyolali, Jawa Tengah 57352',
    'email' => 'besukijayahanuris@gmail.com',
    'alt_email' => 'abonbesukijaya@gmail.com',
    'phone_display' => '0851-2466-9498',
    'phone_intl' => '+62 851-2466-9498',
    'whatsapp' => preg_replace('/\D+/', '', (string) (env('BESUKI_WHATSAPP') ?: '6285124669498')),
    'nib_bjhs' => '2309260023195',
    'nib_bja' => '2206230095028',
    'halal_number' => 'ID33110080950910926',
    'halal_product_count' => 62,
    'slides' => [1, 2, 3],
    'socials' => [
        'instagram' => ['handle' => '@abonbesukijaya.id', 'url' => 'https://instagram.com/abonbesukijaya.id'],
        'tiktok' => ['handle' => '@abonbesukijaya', 'url' => 'https://tiktok.com/@abonbesukijaya'],
    ],

    'vision' => 'Menjadi pelopor dalam produk abon dan dendeng sapi yang paling terpercaya di Indonesia dengan menetapkan tolok ukur untuk keamanan pangan, kualitas, dan inovasi yang unggul bagi konsumen.',

    'missions' => [
        'Membuat abon dan dendeng sapi berkualitas tinggi menggunakan bahan-bahan terbaik untuk cita rasa dan nutrisi yang unggul.',
        'Menjamin keamanan pangan dengan mengikuti standar produksi pangan yang ketat (CPPOB & kontrol CCP).',
        'Berizin edar pangan resmi (BPOM RI MD & SPP-IRT) dan sertifikat halal BPJPH yang jelas untuk membangun kepercayaan konsumen.',
        'Meningkatkan jangkauan pasar nasional dengan tetap menjaga standar tertinggi dalam produksi dan keamanan pangan.',
        'Memberdayakan sumber daya manusia di sekitar lingkungan produksi di Dukuh Besuki, Boyolali.',
    ],

    'company_metrics' => [
        ['value' => '1984', 'label' => 'Berdiri Sejak 1984', 'desc' => 'Dirintis Bapak Winoto di Dukuh Besuki, Ampel, Boyolali — lebih dari 40 tahun pengalaman'],
        ['value' => 'BPOM & Halal', 'label' => 'Sertifikasi Lengkap', 'desc' => 'BPOM RI MD, Halal BPJPH ID33110080950910926 (62 produk), SPP-IRT, CPPOB, dan NIB'],
        ['value' => '6 Tahap QC', 'label' => 'Kontrol CCP Terukur', 'desc' => 'Perebusan 6 jam (100°C), penggorengan 30 menit (140°C), pengepresan, hingga uji kadar air'],
        ['value' => 'OEM / Maklon', 'label' => 'Kapasitas Besar & Fleksibel', 'desc' => 'Layanan white label, private label, dan maklon dengan MOQ fleksibel untuk mitra nasional'],
    ],

    'certifications' => [
        [
            'category' => 'Izin Edar BPOM RI',
            'code' => 'BPOM RI MD 021146000100785',
            'detail' => 'Abon Sapi 99 Manis (Plastik PP 1000 g) — Berlaku s.d. 08 September 2030',
        ],
        [
            'category' => 'Izin Edar BPOM RI',
            'code' => 'BPOM RI MD 021146000500785',
            'detail' => 'Abon Sapi 99 Pedas (Plastik PP 1000 g) — Berlaku s.d. 17 September 2030',
        ],
        [
            'category' => 'Izin Edar BPOM RI',
            'code' => 'BPOM RI MD 021146000600785',
            'detail' => 'Abon Daging Ayam 99 (Plastik PP 1000 g) — Berlaku s.d. 19 September 2030',
        ],
        [
            'category' => 'Sertifikat Halal BPJPH',
            'code' => 'ID33110080950910926',
            'detail' => 'Keputusan MUI-LPPOM-33A00080160010926 — Mencakup 62 produk daging dan olahan daging',
        ],
        [
            'category' => 'SPP-IRT (P-IRT)',
            'code' => '2013309190453-30 · 2013309200453-30 · 2013309270453-31',
            'detail' => 'Abon Sapi Supertop, Abon Asli, dan Abon Sapi Super (Abon 99) — Berlaku s.d. 2030–2031',
        ],
        [
            'category' => 'Legalitas Usaha & CPPOB',
            'code' => 'NIB 2309260023195 (BJHS) · NIB 2206230095028 (BJA)',
            'detail' => 'KBLI 10120 (Pengolahan & Pengawetan Daging) & Sertifikat Cara Produksi Pangan Olahan yang Baik (CPPOB)',
        ],
    ],

    'company_values' => [
        ['title' => 'Quality', 'text' => 'Berkomitmen menghasilkan produk dengan kualitas terbaik melalui pemilihan bahan baku segar berkualitas, proses produksi terstandarisasi, serta pengendalian mutu pada setiap tahapan.'],
        ['title' => 'Consistency', 'text' => 'Menjaga konsistensi cita rasa, tekstur serat, standar keamanan pangan, pelayanan, dan ketepatan waktu pengiriman di setiap batch produksi.'],
        ['title' => 'Partnership', 'text' => 'Memandang setiap pelanggan sebagai mitra strategis. Kami menjaga kerahasiaan formula, spesifikasi produk, dan informasi bisnis mitra secara penuh sepanjang kerja sama maklon.'],
    ],

    'product_lines' => [
        [
            'slug' => 'abon-sapi',
            'name' => 'Abon Sapi',
            'group' => 'Abon · BPOM RI MD',
            'img' => 'img/generated/product-abon-sapi.jpg',
            'text' => 'Serat panjang dari daging sapi segar pilihan, berbumbu rempah nusantara — tersedia varian Manis/Original dan Pedas.',
            'facts' => [
                'Varian' => 'Abon Sapi Super 99 (Manis & Pedas), Super Asli, Super Top, Cap Podang, Cap Rajawali',
                'Izin Edar BPOM' => 'BPOM RI MD 021146000100785 (Manis) · BPOM RI MD 021146000500785 (Pedas)',
                'Sertifikat Halal' => 'Halal BPJPH ID33110080950910926',
                'Kemasan' => 'Ritel (100 g, 250 g), curah Plastik PP 1000 g, serta pouch, toples, atau sachet maklon',
            ],
        ],
        [
            'slug' => 'abon-ayam',
            'name' => 'Abon Ayam',
            'group' => 'Abon · BPOM RI MD',
            'img' => 'img/generated/product-abon-ayam.jpg',
            'text' => 'Abon Daging Ayam 99 Super (Original & Pedas) dengan tekstur lembut, ringan, dan gurih — cocok untuk keluarga.',
            'facts' => [
                'Varian' => 'Abon Daging Ayam 99 Super (Original & Pedas) & formulasi khusus maklon',
                'Izin Edar BPOM' => 'BPOM RI MD 021146000600785 (berlaku s.d. 19 September 2030)',
                'Sertifikat Halal' => 'Halal BPJPH ID33110080950910926',
                'Kemasan' => 'Ritel (100 g, 250 g), curah Plastik PP 1000 g, serta pouch, toples, atau sachet maklon',
            ],
        ],
        [
            'slug' => 'dendeng',
            'name' => 'Dendeng Sapi',
            'group' => 'Dendeng · Halal BPJPH',
            'img' => 'img/generated/product-dendeng.jpg',
            'text' => 'Irisan daging sapi berbumbu rempah manis-gurih khas Jawa Tengah, digoreng kering dan renyah untuk ritel maupun maklon.',
            'facts' => [
                'Bahan utama' => 'Irisan daging sapi pilihan & rempah nusantara',
                'Sertifikat Halal' => 'Halal BPJPH ID33110080950910926',
                'Standar mutu' => 'CPPOB (Cara Produksi Pangan Olahan yang Baik)',
                'Kemasan' => 'Pouch, toples, sachet, atau kemasan khusus mitra maklon',
            ],
        ],
    ],

    'maklon_packaging' => ['Pouch (100g / 250g)', 'Toples Premium', 'Sachet Sekali Saji', 'Plastik PP 1000g'],

    'maklon_terms' => [
        'Model kemitraan' => 'Maklon (OEM), White Label, dan Private Label untuk perusahaan, distributor, UMKM, maupun pemilik merek.',
        'Jumlah pesanan minimum (MOQ)' => 'MOQ fleksibel menyesuaikan jenis produk, formulasi resep, dan format kemasan (dibahas saat konsultasi).',
        'Kerahasiaan formula' => 'Menjaga penuh kerahasiaan formula, spesifikasi produk, dan informasi bisnis setiap mitra sepanjang kerja sama.',
        'Legalitas & standar' => 'Diproduksi di fasilitas berstandar CPPOB dengan rekam jejak izin BPOM RI MD, SPP-IRT, dan Halal BPJPH.',
        'Pengembangan sampel' => 'Penyesuaian profil rasa (manis, gurih, pedas), tekstur serat, ukuran kemasan, hingga desain label sebelum produksi massal.',
    ],

    'advantages' => [
        ['title' => 'Berpengalaman sejak 1984', 'text' => 'Lebih dari 40 tahun keahlian mengolah abon dan dendeng di sentra pangan Dukuh Besuki, Ampel, Boyolali.'],
        ['title' => 'Resep & cita rasa konsisten', 'text' => 'Takaran bumbu dan kontrol suhu-waktu (CCP) terjaga seragam di setiap batch produksi.'],
        ['title' => 'Bahan baku berkualitas', 'text' => 'Menggunakan daging sapi dan ayam segar terkurasi serta rempah pilihan nusantara.'],
        ['title' => 'Sertifikasi lengkap', 'text' => 'Didukung BPOM RI MD, Halal BPJPH (62 produk), SPP-IRT, CPPOB, dan NIB resmi.'],
        ['title' => 'Kapasitas produksi besar', 'text' => 'Siap memenuhi kebutuhan ritel modern, distributor nasional, hingga permintaan musiman.'],
        ['title' => 'OEM & White Label', 'text' => 'Layanan menyeluruh mulai dari pengembangan resep, produksi, hingga pengemasan merek Anda.'],
        ['title' => 'MOQ fleksibel', 'text' => 'Skala pesanan dapat disesuaikan dengan tahap pertumbuhan merek mitra, dari UMKM hingga korporasi.'],
        ['title' => 'Tim produksi berpengalaman', 'text' => 'Dikerjakan oleh tim dapur terlatih dan diawasi ketat oleh tim Quality Control.'],
        ['title' => 'Pengiriman tepat waktu', 'text' => 'Perencanaan jadwal produksi dan pengemasan rapi untuk pengiriman tepat waktu ke lokasi mitra.'],
    ],

    'maklon_steps' => [
        ['title' => 'Consult & Develop', 'text' => 'Konsultasi kebutuhan dan formulasi resep sesuai target pasar dan segmen harga Anda.'],
        ['title' => 'Sample & Approval', 'text' => 'Uji rasa sampel hingga spesifikasi tekstur, bumbu, dan kemasan disepakati bersama.'],
        ['title' => 'Produce & QC', 'text' => 'Produksi massal berstandar CPPOB dengan kontrol CCP dan uji kadar air ketat.'],
        ['title' => 'Packing & Delivery', 'text' => 'Pengemasan higienis (continuous band sealer) dan pengiriman tepat waktu ke lokasi Anda.'],
    ],

    'step_details' => [
        ['code' => 'Consult', 'title' => 'Konsultasi', 'you' => 'Sampaikan konsep merek, jenis produk, target pasar, dan perkiraan volume pesanan.', 'we' => 'Memetakan kebutuhan produk, opsi legalitas, estimasi biaya, dan pilihan kemasan.'],
        ['code' => 'Develop', 'title' => 'Pengembangan Resep', 'you' => 'Berikan arahan profil rasa (manis, gurih, pedas), tekstur serat, dan kisaran harga.', 'we' => 'Menyusun formulasi resep serta spesifikasi komposisi secara rahasia dan terukur.'],
        ['code' => 'Sample', 'title' => 'Pembuatan Sampel', 'you' => 'Mencicipi sampel produk dan memberikan catatan penyesuaian bila diperlukan.', 'we' => 'Memproduksi sampel uji rasa hingga profil rasa dan tekstur sesuai ekspektasi.'],
        ['code' => 'Approval', 'title' => 'Persetujuan', 'you' => 'Menyetujui sampel final, ukuran berat bersih, desain label, dan jadwal produksi.', 'we' => 'Mengunci spesifikasi teknis batch produksi dan menyiapkan jadwal lini dapur.'],
        ['code' => 'Produce', 'title' => 'Produksi', 'you' => 'Memantau progres jadwal sesuai timeline yang telah disepakati.', 'we' => 'Memproduksi pesanan dengan kontrol CCP (rebus 100°C 6 jam & goreng 140°C 30 menit).'],
        ['code' => 'QC', 'title' => 'Quality Control', 'you' => 'Menerima jaminan kesesuaian mutu dengan sampel yang disepakati.', 'we' => 'Memeriksa organoleptik, kadar air (moisture analyzer), dan kerapatan segel.'],
        ['code' => 'Packing', 'title' => 'Pengemasan', 'you' => 'Menyiapkan desain/kemasan merek Anda (atau memanfaatkan bantuan tim kami).', 'we' => 'Menimbang presisi dan menyegel kemasan pouch, toples, sachet, atau PP 1 kg higienis.'],
        ['code' => 'Delivery', 'title' => 'Pengiriman', 'you' => 'Menentukan alamat tujuan dan jadwal penerimaan barang.', 'we' => 'Mengemas karton rapi di atas palet dan mengirim tepat waktu ke lokasi mitra.'],
    ],

    'facilities' => [
        [
            'title' => 'Dapur pengolahan berstandar CPPOB',
            'text' => 'Dilengkapi ketel perebusan stainless food-grade, area penyuwiran dan pencampuran bumbu terpisah, serta mesin penggorengan dan pengepres minyak dengan kontrol suhu-waktu (CCP).',
            'img' => 'img/generated/heritage-braising.jpg',
        ],
        [
            'title' => 'Quality Control & area pengemasan higienis',
            'text' => 'Pemeriksaan bahan baku masuk, pengujian kadar air menggunakan moisture analyzer, serta pengemasan menggunakan mesin continuous band sealer oleh personel ber-APD lengkap.',
            'img' => 'img/generated/qc-moisture-lab.jpg',
        ],
        [
            'title' => 'Gudang bahan baku & logistik pengiriman',
            'text' => 'Penyimpanan bahan baku dan produk jadi di atas palet dengan sistem FIFO/FEFO serta penataan karton rapi untuk menjamin pengiriman tepat waktu ke seluruh Indonesia.',
            'img' => 'img/generated/news-distribution.jpg',
        ],
    ],

    'governance_pillars' => [
        ['title' => 'Keamanan Pangan & CPPOB', 'desc' => 'Penerapan ketat 2 titik kendali kritis (CCP: perebusan 100°C/6 jam & penggorengan 140°C/30 menit), uji moisture analyzer, serta izin edar BPOM RI MD & Halal BPJPH.'],
        ['title' => 'Kerahasiaan & Akuntabilitas Mitra', 'desc' => 'Komitmen nilai Partnership: menjaga kerahasiaan formula, spesifikasi produk, dan data bisnis mitra maklon dengan kontrak tertulis dan pengiriman tepat waktu.'],
        ['title' => 'Ketertelusuran & Manajemen Risiko', 'desc' => 'Pencatatan batch produksi, penyimpanan bahan baku dan barang jadi berbasis FIFO/FEFO, serta seleksi pemasok daging dan rempah terkurasi.'],
        ['title' => 'Pemberdayaan SDM & K3L', 'desc' => 'Pemberdayaan warga sekitar Dukuh Besuki, kewajiban APD lengkap di zona dapur dan pengemasan, serta sanitasi peralatan stainless food-grade.'],
    ],

    'milestones' => [
        ['year' => '1984', 'title' => 'Dirintis oleh Bapak Winoto', 'text' => 'Berawal pada April 1984 di Dukuh Besuki, Desa Tanduk, Kecamatan Ampel, Boyolali — menghadirkan cita rasa abon tradisional rumahan yang otentik dan konsisten.'],
        ['year' => 'Ekspansi Merek', 'title' => 'Lahirnya Ragam Lini Produk Unggulan', 'text' => 'Memperluas jangkauan pasar Jawa Tengah hingga nasional melalui varian Abon Sapi Super 99, Abon Ayam 99, Super Asli, Cap Podang, Super Top, hingga layanan maklon.'],
        ['year' => '2023–2025', 'title' => 'Standarisasi Industri, BPOM & CPPOB', 'text' => 'Pelembagaan badan usaha (NIB CV Besuki Jaya Abadi 2206230095028), penerapan SOP berbasis CCP (100°C 6 jam & 140°C 30 menit), sertifikasi CPPOB, SPP-IRT, serta terbitnya izin edar BPOM RI MD.'],
        ['year' => '2026', 'title' => 'CV Besuki Jaya Hanuris Sejahtera & 62 Produk Halal', 'text' => 'Penguatan entitas manufaktur melalui CV Besuki Jaya Hanuris Sejahtera (NIB 2309260023195, KBLI 10120) dan Sertifikat Halal BPJPH ID33110080950910926 untuk 62 produk olahan daging.'],
    ],

    'faqs' => [
        ['q' => 'Apa saja layanan kemitraan yang tersedia di Besuki?', 'a' => 'Kami menyediakan layanan maklon (OEM), white label, dan private label untuk produk abon sapi, abon ayam, dan dendeng bagi perusahaan, distributor, UMKM, maupun pemilik merek.'],
        ['q' => 'Apakah fasilitas produksi Besuki sudah memiliki legalitas lengkap?', 'a' => 'Ya. Produksi kami dijalankan dengan standar CPPOB serta didukung izin edar BPOM RI MD (021146000100785, 021146000500785, 021146000600785), Sertifikat Halal BPJPH ID33110080950910926 (mencakup 62 produk), SPP-IRT, dan NIB resmi.'],
        ['q' => 'Bagaimana jaminan kerahasiaan resep dan data merek klien?', 'a' => 'Partnership adalah salah satu nilai inti kami. Besuki menjaga penuh kerahasiaan formula, spesifikasi produk, dan informasi bisnis seluruh mitra maklon.'],
        ['q' => 'Berapa jumlah minimum pesanan (MOQ)?', 'a' => 'MOQ bersifat fleksibel bergantung pada jenis produk, resep khusus, dan format kemasan. Hubungi tim kami via WhatsApp 0851-2466-9498 atau formulir penawaran untuk rincian terbaru.'],
        ['q' => 'Apakah saya bisa mencicipi sampel terlebih dahulu sebelum produksi massal?', 'a' => 'Bisa. Dalam alur kerja sama 8 tahap kami, setelah konsultasi dan pengembangan resep, kami membuat sampel untuk Anda uji rasa hingga mendapat persetujuan (approval) sebelum produksi dimulai.'],
        ['q' => 'Opsi kemasan apa saja yang dapat dipilih?', 'a' => 'Tersedia pouch berdiri, toples, sachet, serta kemasan curah/bulk plastik PP 1000 g. Ukuran berat bersih (100 g, 250 g, 1 kg, dll.) dan penyesuaian desain label dapat dibahas saat konsultasi.'],
    ],

    'brands' => [
        [
            'id' => 1,
            'name' => 'Abon Sapi Super 99',
            'tagline' => 'Varian unggulan abon sapi Manis & Pedas bersertifikat BPOM RI MD & Halal BPJPH.',
            'about' => [
                'Abon Sapi Super 99 adalah lini unggulan CV Besuki Jaya Hanuris Sejahtera yang diolah dari daging sapi segar pilihan dengan resep rempah Boyolali sejak 1984.',
                'Memiliki izin edar resmi BPOM RI MD 021146000100785 (Manis) dan BPOM RI MD 021146000500785 (Pedas) serta Sertifikat Halal BPJPH ID33110080950910926.',
            ],
            'img' => 'img/generated/product-abon-sapi.jpg',
            'products' => [
                ['name' => 'Abon Sapi 99 Manis', 'composition' => 'Daging sapi pilihan, gula, garam, bawang merah, bawang putih, kemiri, kelapa, rempah-rempah.', 'sizes' => 'Plastik PP 1000 g · Pouch Ritel 100 g / 250 g'],
                ['name' => 'Abon Sapi 99 Pedas', 'composition' => 'Daging sapi pilihan, cabai pilihan, gula, garam, bawang, kemiri, rempah nusantara.', 'sizes' => 'Plastik PP 1000 g · Pouch Ritel 100 g / 250 g'],
            ],
        ],
        [
            'id' => 2,
            'name' => 'Abon Ayam 99 Super',
            'tagline' => 'Abon daging ayam segar berserat lembut dan gurih (BPOM RI MD 021146000600785).',
            'about' => [
                'Abon Daging Ayam 99 Super diproses dari daging ayam segar pilihan melalui SOP perebusan 6 jam (100°C) dan penggorengan terkontrol (140°C).',
                'Tersedia dalam pilihan Original dan Pedas dengan sertifikasi BPOM RI MD dan Halal BPJPH.',
            ],
            'img' => 'img/generated/product-abon-ayam.jpg',
            'products' => [
                ['name' => 'Abon Daging Ayam 99 Original', 'composition' => 'Daging ayam segar, gula, garam, minyak goreng, bawang merah, bawang putih, kemiri, kelapa, rempah.', 'sizes' => 'Plastik PP 1000 g · Pouch Ritel 100 g / 250 g'],
                ['name' => 'Abon Daging Ayam 99 Pedas', 'composition' => 'Daging ayam segar, cabai, gula, garam, bawang, kemiri, rempah nusantara.', 'sizes' => 'Plastik PP 1000 g · Pouch Ritel 100 g / 250 g'],
            ],
        ],
        [
            'id' => 3,
            'name' => 'Abon Sapi Super Asli',
            'tagline' => 'Racikan resep warisan 1984 dengan serat panjang renyah dan aroma rempah otentik.',
            'about' => [
                'Mengusung cita rasa asli khas Dukuh Besuki yang telah dipercaya keluarga Indonesia selama lebih dari 40 tahun.',
                'Terdaftar dengan izin SPP-IRT 2013309200453-30 dan Sertifikat Halal BPJPH ID33110080950910926.',
            ],
            'img' => 'img/generated/abon-frying-fibers.jpg',
            'products' => [
                ['name' => 'Abon Sapi Super Asli', 'composition' => 'Daging sapi segar pilihan, rempah-rempah alami, santan kelapa, gula, garam.', 'sizes' => 'Pouch Ritel 100 g / 250 g & Curah 1 kg'],
            ],
        ],
        [
            'id' => 4,
            'name' => 'Abon Sapi Crispy Super Top',
            'tagline' => 'Varian abon sapi bertekstur ekstra renyah dengan pengeringan presisi.',
            'about' => [
                'Diproses dengan teknik pengepresan minyak dan pemukulan serat agar menghasilkan tekstur renyah, ringan, dan tidak menggumpal.',
                'Terdaftar dengan izin SPP-IRT 2013309190453-30 dan Halal BPJPH.',
            ],
            'img' => 'img/generated/packaging-lineup.jpg',
            'products' => [
                ['name' => 'Abon Sapi Crispy Super Top', 'composition' => 'Daging sapi pilihan, bumbu rempah tradisional Boyolali, bawang goreng.', 'sizes' => 'Pouch 100 g / 250 g & Toples'],
            ],
        ],
        [
            'id' => 5,
            'name' => 'Dendeng Sapi Besuki',
            'tagline' => 'Irisan daging sapi berbumbu manis-gurih khas Jawa Tengah berstandar CPPOB.',
            'about' => [
                'Diolah dari irisan daging sapi pilihan dengan bumbu rempah manis-gurih khas Jawa Tengah, digoreng kering dan renyah.',
                'Cocok sebagai lauk praktis keluarga, oleh-oleh, maupun produk private label mitra.',
            ],
            'img' => 'img/generated/product-dendeng.jpg',
            'products' => [
                ['name' => 'Dendeng Sapi Manis Gurih', 'composition' => 'Irisan daging sapi segar, ketumbar, lengkuas, gula merah, bawang putih, garam.', 'sizes' => 'Pouch & Kemasan Khusus Mitra'],
            ],
        ],
        [
            'id' => 6,
            'name' => 'Maklon (OEM & White Label)',
            'tagline' => 'Layanan produksi abon dan dendeng dengan merek Anda sendiri dan MOQ fleksibel.',
            'about' => [
                'Besuki menyediakan layanan maklon (OEM, white label, dan private label) mulai dari konsultasi, R&D sampel, produksi berstandar CPPOB, hingga pengemasan.',
                'Kami menjaga penuh kerahasiaan formula, spesifikasi produk, dan data bisnis seluruh mitra.',
            ],
            'img' => 'img/generated/maklon-packaging.jpg',
            'products' => [
                ['name' => 'Paket Maklon Abon & Dendeng', 'composition' => 'Formulasi disesuaikan dengan spesifikasi rasa, kadar serat, dan target harga mitra.', 'sizes' => 'Pouch, Toples, Sachet, atau Curah PP 1000 g'],
            ],
        ],
    ],

    'news' => [
        [
            'id' => 1,
            'title' => 'Ekspansi Kapasitas Dapur Produksi Besuki di Ampel, Boyolali',
            'date' => '12 November 2026',
            'tag' => 'Berita',
            'category' => 'Berita',
            'img' => 'img/generated/factory-hygienic.jpg',
            'body' => [
                'Berdiri sejak 1984 oleh Bapak Winoto di Dukuh Besuki, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, keluarga besar Besuki melalui CV Besuki Jaya Hanuris Sejahtera (BJHS) terus meningkatkan kapasitas fasilitas pengolahan pangan berstandar CPPOB.',
                'Penataan alur produksi satu arah memisahkan area penerimaan dan sortasi bahan baku, zona perebusan dan penggorengan terkontrol (CCP), hingga ruang pengemasan higienis menggunakan continuous band sealer.',
                'Dengan kapasitas produksi besar yang terukur, Besuki siap melayani lonjakan permintaan ritel maupun mitra maklon (OEM & White Label) di seluruh Indonesia dengan ketepatan waktu pengiriman.',
            ],
        ],
        [
            'id' => 2,
            'title' => '8 Tahap Kemitraan Maklon & White Label untuk Brand Kuliner Nusantara',
            'date' => '28 Oktober 2026',
            'tag' => 'Kegiatan',
            'category' => 'Kegiatan',
            'img' => 'img/generated/maklon-packaging.jpg',
            'body' => [
                'Melalui divisi maklon (OEM, white label, dan private label), Besuki membuka konsultasi bagi pelaku UMKM, distributor, maupun brand ritel yang ingin menghadirkan lini produk abon dan dendeng berkualitas.',
                'Seluruh proyek mengikuti 8 tahap terstruktur: Consult, Develop, Sample, Approval, Produce, QC, Packing, dan Delivery — dengan jaminan penuh atas kerahasiaan formula serta spesifikasi mitra.',
                'Didukung MOQ fleksibel dan rekam jejak legalitas BPOM RI MD serta Halal BPJPH, mitra dapat meluncurkan produk siap edar tanpa harus membangun fasilitas pabrik sendiri sejak awal.',
            ],
        ],
        [
            'id' => 3,
            'title' => 'Pemberdayaan SDM Lokal & Pemasok Bahan Baku di Boyolali',
            'date' => '15 Oktober 2026',
            'tag' => 'CSR',
            'category' => 'CSR',
            'img' => 'img/generated/csr-spices.jpg',
            'body' => [
                'Salah satu misi resmi Besuki adalah memberdayakan sumber daya manusia di sekitar lingkungan produksi Dukuh Besuki, Kecamatan Ampel, Kabupaten Boyolali.',
                'Lebih dari empat dekade sejak 1984, keberlanjutan produksi kami bertumpu pada tim dapur berpengalaman dari warga sekitar serta kemitraan jangka panjang dengan pemasok daging dan rempah Jawa Tengah.',
                'Inisiatif ini memastikan kesegaran bahan baku sekaligus mendorong pertumbuhan ekonomi masyarakat di sekitar sentra industri pangan Boyolali.',
            ],
        ],
        [
            'id' => 4,
            'title' => 'Standar CCP & Uji Kadar Air pada Produksi Abon Sapi dan Ayam',
            'date' => '02 Oktober 2026',
            'tag' => 'Berita',
            'category' => 'Berita',
            'img' => 'img/generated/product-abon-sapi.jpg',
            'body' => [
                'Kualitas dan daya simpan abon sangat ditentukan oleh ketepatan suhu, waktu, serta kadar air produk akhir.',
                'Sesuai SOP resmi proses produksi abon sapi dan abon ayam Besuki, terdapat dua Critical Control Point (CCP): perebusan daging bersama rempah aromatik selama 6 jam di suhu 100°C dan penggorengan terkontrol selama 30 menit di suhu 140°C.',
                'Setelah proses pengepresan minyak dan pemukulan serat, setiap batch diperiksa oleh tim QC termasuk pengukuran kadar air menggunakan moisture analyzer sebelum dikemas dan disimpan.',
            ],
        ],
        [
            'id' => 5,
            'title' => 'Sertifikasi Halal BPJPH 62 Produk & Izin Edar BPOM RI MD Besuki',
            'date' => '19 September 2026',
            'tag' => 'Kegiatan',
            'category' => 'Kegiatan',
            'img' => 'img/generated/news-distribution.jpg',
            'body' => [
                'Keamanan pangan dan kejelasan izin edar merupakan fondasi kepercayaan konsumen maupun mitra distribusi modern.',
                'Seluruh rangkaian produk kami telah mengantongi Sertifikat Halal BPJPH nomor ID33110080950910926 yang mencakup 62 produk daging dan olahan daging, serta izin edar BPOM RI MD untuk Abon Sapi 99 Manis, Abon Sapi 99 Pedas, dan Abon Daging Ayam 99.',
                'Capaian legalitas ini memperkuat posisi produk Besuki di jaringan ritel, pusat oleh-oleh, pasar digital, dan kerja sama maklon nasional.',
            ],
        ],
        [
            'id' => 6,
            'title' => 'Penerapan CPPOB & Higienitas Pangan di Lingkungan Produksi',
            'date' => '05 September 2026',
            'tag' => 'CSR',
            'category' => 'CSR',
            'img' => 'img/generated/qc-team.jpg',
            'body' => [
                'CV Besuki Jaya Hanuris Sejahtera secara konsisten menerapkan Cara Produksi Pangan Olahan yang Baik (CPPOB) dan pembekalan keselamatan serta kesehatan kerja bagi seluruh staf produksi.',
                'Di area pemasakan hingga pengemasan, setiap personel diwajibkan mengenakan alat pelindung diri lengkap meliputi penutup kepala, masker, dan sarung tangan food-grade.',
                'Dengan budaya kerja higienis dan disiplin pencatatan batch, Besuki memastikan lingkungan kerja yang aman sekaligus menghasilkan produk terpercaya bagi keluarga Indonesia.',
            ],
        ],
    ],

    'empty_pages' => [
        'sejarah-besuki' => ['title' => 'Sejarah Besuki', 'description' => 'Perjalanan CV Besuki Jaya Hanuris Sejahtera sejak dirintis tahun 1984 oleh Bapak Winoto di Dukuh Besuki, Boyolali.'],
        'tata-kelola-perusahaan' => ['title' => 'Tata Kelola Perusahaan', 'description' => 'Komitmen tata kelola, keamanan pangan CPPOB, serta kerahasiaan mitra maklon CV Besuki Jaya Hanuris Sejahtera.'],
        'daftar-produk' => ['title' => 'Daftar Produk', 'description' => 'Katalog lengkap produk abon sapi, abon ayam, dan dendeng sapi Besuki bersertifikat BPOM RI MD & Halal BPJPH.'],
        'distribusi' => ['title' => 'Mitra Distribusi', 'description' => 'Peluang kerja sama distribusi dan reseller produk abon dan dendeng Besuki di seluruh Indonesia.'],
        'keberlanjutan' => ['title' => 'Keberlanjutan & CSR', 'description' => 'Pemberdayaan SDM lokal Dukuh Besuki Boyolali dan kemitraan pemasok bahan baku berkelanjutan.'],
        'kegiatan' => ['title' => 'Kegiatan Besuki', 'description' => 'Dokumentasi kegiatan operasional, pameran, dan inisiatif kemasyarakatan CV Besuki Jaya Hanuris Sejahtera.'],
        'kontak' => ['title' => 'Kontak', 'description' => 'Hubungi kantor pusat dan fasilitas produksi CV Besuki Jaya Hanuris Sejahtera di Boyolali.'],
        'karir' => ['title' => 'Karir & Magang', 'description' => 'Informasi karir, pemberdayaan SDM lokal, dan program magang di CV Besuki Jaya Hanuris Sejahtera.'],
    ],
];
