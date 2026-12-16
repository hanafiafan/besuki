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
    'slides' => [1, 2, 3],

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
        'products' => collect(range(1, 4))->map(fn ($p) => "Produk Placeholder $n.$p")->all(),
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
