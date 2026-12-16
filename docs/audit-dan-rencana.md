# Audit desain dan arsitektur website Besuki

Tanggal audit: 16 Desember 2026. Tidak ada kode website yang diubah.

## Ringkasan

Tampilan sudah cukup rapi, tetapi website **belum siap diluncurkan**. Tiga penghalang utama:

1. Menu tidak bisa dipakai dengan keyboard.
2. Isinya masih placeholder dan formulir kontak belum aktif.
3. Tidak ada version control, jadi perubahan tidak bisa dibatalkan dengan aman.

| Aspek | Nilai | Alasan singkat |
|---|---|---|
| Desain visual | C+ | Warna dan huruf konsisten; foto belum ada, gaya lama dan baru bercampur |
| Kesan "templat/AI" | C | Banyak kartu membulat, label kapital, dan animasi muncul di tiap seksi |
| Aksesibilitas | D | Navigasi keyboard gagal total |
| Arsitektur | C- | Laravel-nya sederhana dan bersih; lapisan CSS/JS warisan berat dan rapuh |
| SEO teknis | C+ | Meta, sitemap, dan data terstruktur ada; isi asli masih sedikit |

Nilai di atas adalah penilaian saya, bukan keluaran alat.

## Cara audit

- Panduan: skill `design-auditor` dan `a11y-audit`, ditambah `frontend-design` dan aturan brand Besuki.
- Skrip bawaan kedua skill butuh Python, yang belum terpasang. Pengukuran diganti dengan skrip Node dan JavaScript di browser.
- Sembilan halaman diukur pada lebar 375 px dan 1600 px.
- **Belum dicek:** pembaca layar, Lighthouse, ponsel asli, server produksi, dan kontras teks yang berada di atas gambar atau gradasi.

## Temuan

### A. Aksesibilitas

| Prioritas | Temuan | Bukti |
|---|---|---|
| Kritis | Tombol hamburger, tutup menu, pencarian, dan judul dropdown tidak bisa difokus keyboard. Di bawah 1500 px menu tidak bisa dibuka sama sekali | 9 elemen diperiksa, 0 bisa difokus; berupa `div`, `img`, dan teks di `li` (`partials/header.blade.php`) |
| Tinggi | Slider hero berputar otomatis tanpa tombol jeda (WCAG 2.2.2) | `main.min.js`, `autoplay: true` |
| Tinggi | Tidak ada `<main>` dan tautan "lompat ke konten" | Semua halaman |
| Sedang | Urutan heading melompat | Semua halaman kecuali 404; beranda 2 kali |
| Sedang | Filosofi punya dua `<h1>` | `pages/filosofi.blade.php` |
| Sedang | Pencarian tidak berfungsi (`action="#clone-demo"`) | Header |
| Rendah | 7 teks berukuran di bawah 12 px di beranda ponsel, 3 di halaman lain | Ukuran 375 px |

Yang sudah baik: tidak ada gulir horizontal, semua gambar punya atribut `alt`, `lang="id"` terpasang, dan tidak ditemukan kontras teks yang gagal pada latar polos.

### B. Desain

- **Foto.** Hero, produk, pabrik, dan tim masih kotak placeholder. Ini penyebab terbesar tampilan belum meyakinkan. Teks di gambar hero bertabrakan dengan judul.
- **Dua bahasa visual.** Sisa tema lama (label kapital, judul script putih besar, blok emas di gambar visi) bercampur dengan kartu dan bento yang baru.
- **Huruf script terlalu sering.** Semua judul halaman dalam memakai Kaushan Script. Script lebih kuat jika hanya untuk satu kata aksen.
- **Animasi terlalu merata.** Hampir tiap seksi punya animasi muncul. Sebaiknya satu momen utama (hero), sisanya hanya sebagai respons tindakan pengguna. Lapisan ini saya tambahkan pada putaran sebelumnya.
- **Menu terlalu besar untuk isinya.** 13 dari 19 halaman masih kosong, termasuk Tata Kelola dan Keberlanjutan yang lazim untuk perusahaan publik.
- **Klaim belum terverifikasi.** BPOM, Halal, "terkemuka di Indonesia", dan "LEADING IN QUALITY".

### C. Arsitektur

Susunan saat ini: Laravel 13, halaman Blade, data merek dan berita di `config/besuki.php`, 11 route, dan tema CSS/JS hasil salinan situs lain.

| Prioritas | Temuan | Bukti / dampak |
|---|---|---|
| Kritis | Folder proyek bukan repositori git | Tidak ada riwayat; cadangan hanya salinan manual di folder sementara |
| Tinggi | Konfigurasi masih mode pengembangan | `APP_DEBUG=true`, `APP_ENV=local`, `APP_URL` localhost, `APP_LOCALE=en` |
| Tinggi | jQuery 1.11.2 | Punya celah XSS yang sudah dipublikasikan (CVE-2015-9251, 2019-11358, 2020-11022/11023). Risiko saat ini rendah karena tidak ada input pengguna yang dirender |
| Tinggi | CSS dan JS warisan berat | 317 KB CSS dan 365 KB JS tanpa kompresi; di 9 halaman hanya sekitar 250 dari 1.553 selector tema yang cocok (perkiraan, keadaan yang dibuat JS bisa terlewat) |
| Sedang | Situs statis bergantung pada database | `SESSION_DRIVER=database`: tiap kunjungan menulis sesi, mengirim cookie, dan dibalas `no-cache` |
| Sedang | Sisa alat kloning | Skrip pembongkar slick di `layouts/app.blade.php`, skrip `slickGoTo` di dua halaman, `clone-toast` di `app.js`, `#clone-demo` di header |
| Sedang | Lapisan CSS menimpa lapisan | `besuki-theme.css` memakai 19 `!important`; breakpoint 1279, 1500, 991, 767, 575 px tidak seragam |
| Sedang | Halaman berulang | 13 view kosong hampir identik; blok hero halaman dalam disalin di tiap view |
| Rendah | File bawaan tidak dipakai | `welcome.blade.php`, `resources/css`, `resources/js`, `vite.config.js`, `ExampleTest` |
| Rendah | Belum ada halaman error bermerek | 404 tampil "Not Found" berbahasa Inggris |

Berat halaman: sekitar 750 KB sampai 1 MB per halaman, sebagian besar CSS dan JS. Semua gambar tanpa `width` dan `height`, sehingga tata letak bisa bergeser saat memuat.

## Rencana pengembangan

Ukuran: **K** kecil, **S** sedang, **B** besar.

### Tahap 0: Jaring pengaman
| Pekerjaan | Ukuran | Selesai jika |
|---|---|---|
| `git init` dan commit pertama (pastikan `.env` tidak ikut) | K | `git log` berisi satu commit bersih |

### Tahap 1: Aksesibilitas
| Pekerjaan | Ukuran | Selesai jika |
|---|---|---|
| Ganti kontrol header dengan `<button>` ber-`aria-expanded`; dropdown bisa dibuka dengan Enter dan ditutup dengan Escape | S | Seluruh menu bisa dipakai tanpa mouse, di lebar 375 dan 1600 px |
| Tambah `<main>`, tautan lompat, rapikan urutan heading | K | Satu `h1` per halaman, tidak ada lompatan |
| Tombol jeda slider, atau ganti slider dengan satu hero diam | K | Tidak ada gerak otomatis tanpa kendali |
| Hapus pencarian sampai benar-benar ada | K | Tidak ada kontrol mati |
| Halaman 404 bermerek | K | 404 berbahasa Indonesia dengan jalan kembali |

### Tahap 2: Siap luncur
| Pekerjaan | Ukuran | Butuh dari Anda |
|---|---|---|
| Foto asli (hero, produk, pabrik, tim) | S | Foto |
| Nama merek, produk, dan proses maklon yang benar | S | Data |
| Verifikasi atau hapus klaim | K | Nomor izin dan sertifikat |
| Kontak lewat WhatsApp dan email | K | Nomor dan alamat email |
| Sembunyikan menu halaman kosong | K | Daftar halaman yang dipertahankan |
| Konfigurasi produksi, sesi `file` atau tanpa sesi, baris sitemap di `robots.txt` | K | Domain dan hosting |
| Kebijakan privasi, jika formulir mengumpulkan data | K | Persetujuan isi |

### Tahap 3: Bersihkan front end
Kerjakan setelah tahap 1, satu halaman per langkah.

| Pekerjaan | Ukuran | Selesai jika |
|---|---|---|
| Komponen Blade untuk hero halaman dalam dan satu view untuk halaman kosong | K | Tidak ada blok yang disalin |
| Ganti slider dan menu jQuery dengan CSS dan JS biasa, lalu hapus `main.min.js` dan skrip sisa kloning | B | Tidak ada jQuery; semua fungsi tetap jalan |
| Tulis CSS sendiri berbasis token, hapus tema lama | B | Satu stylesheet, breakpoint seragam, tanpa `!important` |
| Atribut ukuran gambar, format WebP, kompresi aktif | K | Halaman di bawah 300 KB tanpa foto besar |

### Tahap 4: Penyempurnaan desain
| Pekerjaan | Ukuran | Selesai jika |
|---|---|---|
| Satu arah visual: script hanya untuk kata aksen, label kapital dikurangi | S | Semua halaman terlihat satu keluarga |
| Kurangi animasi menjadi satu momen utama | K | Hanya hero yang bergerak sendiri |
| Halaman produk berisi foto, komposisi, ukuran kemasan, dan tombol pesan | S | Pengunjung bisa memesan dari halaman produk |
| Halaman maklon dengan jumlah minimum, contoh kemasan, dan formulir singkat | S | Calon mitra tahu syarat tanpa bertanya |

### Tahap 5: Hanya jika dibutuhkan
- Panel admin atau database untuk merek dan berita: kerjakan jika orang non-teknis harus mengubah isi secara rutin. Selama jarang berubah, `config/besuki.php` cukup.
- Bahasa Inggris: kerjakan jika ada target pembeli luar negeri.
- Analitik: pilih yang menghormati privasi dan cantumkan di kebijakan privasi.

## Urutan yang disarankan

Tahap 0, lalu 1, lalu 2. Luncurkan setelah tahap 2. Tahap 3 dan 4 bisa menyusul.
