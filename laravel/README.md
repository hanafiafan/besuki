# Besuki — CV Besuki Jaya Hanuris Sejahtera

Situs company profile berbasis Laravel 13 (PHP 8.3, SQLite). Tema front-end berasal dari hasil kloning;
seluruh konten khusus pihak lain sudah dihapus dan diganti brand Besuki.

## Menjalankan

```bash
php artisan serve --port=4174
```

Buka `http://127.0.0.1:4174/`. Jika SQLite baru: `php artisan migrate`. Tes: `php artisan test`.

## Arsitektur

- `routes/web.php`: `/` → `pages.home`; `/{slug}` → `PageController@show` (404 bila view tidak ada);
  `/sejarah-garudafood` dan `/garudafood-com-{slug}.html` → redirect permanen ke slug baru.
- `resources/views/layouts/app.blade.php` + `partials/header|footer`: kerangka bersama.
- `resources/views/pages/*.blade.php`: 18 halaman.
- `public/css/besuki-theme.css`: override warna brand (navy `#2b3e65`, gold `#c9963b`).

## Status konten

| Halaman | Status |
|---|---|
| Beranda, Filosofi, Hubungi Kami | Konten Besuki |
| Sejarah, Produk, Distribusi, Penghargaan, Struktur (3), Manajemen Risiko, CSR/K3L (5), Berita, Karir | Placeholder "Konten halaman ini sedang disiapkan" |

Halaman khusus pihak lain (merek, berita, laporan keuangan, RUPS, prospektus, versi EN) sudah dihapus.

## Langkah berikutnya

1. Isi halaman placeholder dengan konten asli Besuki.
2. Ganti gambar hero/aset hasil kloning (`public/assets`) dengan foto dan logo Besuki.
3. Form kontak asli (validasi, `@csrf`, Mail) dan pencarian.
4. Pindahkan konten ke database (pages, news, products).
5. Siapkan produksi: `APP_DEBUG=false`, `APP_URL`, `APP_LOCALE=id`.
