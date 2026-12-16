<?php

/*
 * Data placeholder untuk merek, artikel, dan slider.
 * Semua teks di sini hanya contoh. Ganti dengan konten asli Besuki.
 */

$lorem = [
    'Teks placeholder. Paragraf ini menggantikan isi artikel dan akan diganti dengan konten asli Besuki.',
    'Teks placeholder kedua. Gunakan bagian ini untuk menjelaskan kegiatan, produk, atau informasi perusahaan secara lengkap.',
    'Teks placeholder ketiga. Tambahkan foto, kutipan, atau daftar sesuai kebutuhan sebelum halaman diterbitkan.',
];

return [
    // Nomor WhatsApp format internasional tanpa tanda, mis. 62812xxxx. Kosong = tombol mengarah ke halaman kontak.
    'whatsapp' => preg_replace('/\D/', '', (string) env('BESUKI_WHATSAPP')),

    'slides' => [1, 2, 3],

    // Syarat maklon dan contoh kemasan. Ganti dengan data asli.
    'maklon_terms' => [
        'Jumlah pesanan minimum' => 'Placeholder. Isi jumlah minimum per produk.',
        'Waktu produksi' => 'Placeholder. Isi perkiraan lama produksi.',
        'Sampel' => 'Placeholder. Isi biaya dan lama pembuatan sampel.',
    ],
    'maklon_packaging' => ['Contoh kemasan 1', 'Contoh kemasan 2', 'Contoh kemasan 3'],

    // Halaman yang belum punya isi. Buat resources/views/pages/{slug}.blade.php lalu hapus barisnya di sini.
    'empty_pages' => [
        'distribusi' => ['title' => 'Distribusi'],
        'ikhtisar-csr' => ['title' => 'Ikhtisar'],
        'info-karir2' => ['title' => 'Info Karir'],
        'kebijakan-csr' => ['title' => 'Kebijakan CSR'],
        'kebijakan-k3l' => ['title' => 'Kebijakan K3L'],
        'kegiatan-csr' => ['title' => 'Kegiatan CSR'],
        'manajemen-risiko' => ['title' => 'Manajemen Risiko'],
        'penghargaan' => ['title' => 'Penghargaan'],
        'sejarah-besuki' => ['title' => 'Sejarah Besuki'],
        'sekilas-keberlanjutan' => ['title' => 'Sekilas Keberlanjutan'],
        'struktur-organisasi-id' => ['title' => 'Struktur Organisasi'],
        'struktur-perusahaan-id' => ['title' => 'Struktur Perusahaan'],
        'struktur-tata-kelola-id' => ['title' => 'Struktur Tata Kelola'],
    ],

    // Keunggulan. Ubah teks setelah klaim (izin edar, sertifikasi) dikonfirmasi.
    'advantages' => [
        ['title' => 'Berakar di Dukuh Besuki', 'text' => 'Diproduksi di sentra pangan Kecamatan Ampel, Boyolali.'],
        ['title' => 'Merek sendiri dan maklon', 'text' => 'Memproduksi merek mandiri serta melayani mitra maklon.'],
        ['title' => 'Sertifikasi', 'text' => 'Placeholder. Cantumkan nomor izin edar dan sertifikat yang resmi.'],
    ],

    // Alur maklon: contoh urutan, sesuaikan dengan proses asli.
    'maklon_steps' => [
        ['title' => 'Konsultasi', 'text' => 'Diskusikan jenis produk, target pasar, dan perkiraan jumlah.'],
        ['title' => 'Sampel', 'text' => 'Susun resep, uji rasa, dan setujui sampel.'],
        ['title' => 'Produksi', 'text' => 'Produksi sesuai spesifikasi dan kemasan yang disepakati.'],
        ['title' => 'Pengiriman', 'text' => 'Kirim pesanan ke lokasi mitra.'],
    ],

    'brands' => collect(range(1, 6))->map(fn ($n) => [
        'id' => $n,
        'name' => "Merek $n",
        'tagline' => 'Deskripsi singkat merek placeholder.',
        'about' => [
            "Teks placeholder tentang Merek $n. Isi bagian ini dengan sejarah, positioning, dan keunggulan merek.",
            'Teks placeholder kedua. Jelaskan komitmen merek, segmen konsumen, dan kanal distribusinya.',
        ],
        'products' => collect(range(1, 4))->map(fn ($p) => [
            'name' => "Produk Placeholder $n.$p",
            'composition' => 'Placeholder. Isi daftar bahan.',
            'sizes' => 'Placeholder. Isi berat bersih.',
        ])->all(),
    ])->all(),

    'news' => collect(range(1, 6))->map(fn ($n) => [
        'id' => $n,
        'title' => "Judul Artikel Placeholder $n",
        'date' => 'Tanggal placeholder',
        'category' => 'Berita',
        'excerpt' => $lorem[0],
        'body' => $lorem,
    ])->all(),
];
