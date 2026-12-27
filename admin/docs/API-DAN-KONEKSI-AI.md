# Dokumentasi Lengkap API v1, Token Ber-Scope & Koneksi AI — Besuki CMS

Dokumen ini menjelaskan cara menghubungkan asisten AI (**Claude, Antigravity, Hermes, ChatGPT Custom GPT, Gemini, Cursor**) maupun skrip eksternal ke **Panel Admin & CMS CV Besuki Jaya Hanuris Sejahtera**.

---

## 1. Arsitektur & Endpoint Dasar

- **Base URL Localhost:** `http://localhost:3101` *(atau port tempat `admin/` dijalankan)*
- **REST API v1 Prefix:** `/api/v1/...`
- **Spesifikasi OpenAPI 3.1.0:** `GET /api/v1/openapi.json`
- **Server MCP (Streamable HTTP JSON-RPC 2.0):** `POST /api/v1/mcp` (daftar tool: `GET /api/v1/mcp`)
- **Lembar Konteks LLM Publik (Website Utama):** `GET http://localhost:3001/llms.txt`

Setiap perubahan data melalui API v1 maupun MCP secara otomatis:
1. Dicatat ke tabel `activity_logs` atas nama **`AI Token (<Nama Token>)`**.
2. Memicu webhook revalidasi ke aplikasi website utama (`web/` di `/api/revalidate`) agar perubahan langsung tayang.

---

## 2. Sistem Autentikasi & Scope Token

Buat token di panel admin melalui menu **Advanced → Token API & Koneksi AI (`/api-ai`)**.
- Format token: `bsk_live_<40_karakter_acak>`
- Keamanan penyimpanan: Hanya **hash SHA-256** (`token_hash`) dan potongan awal/akhir (`token_prefix`) yang disimpan di database SQLite `admin/data/besuki-cms.db`.

### Header yang Didukung
Pilih salah satu header berikut pada setiap request:

```http
Authorization: Bearer bsk_live_xxxxxxxxxxxxxxxxxxxxxxxx
```
atau:
```http
X-API-Key: bsk_live_xxxxxxxxxxxxxxxxxxxxxxxx
```

### Daftar Scope (Hak Akses)

| Scope | Hak Akses yang Diberikan |
| :--- | :--- |
| `read` | Membaca seluruh data: `overview`, `content`, `inquiries`, `articles`, `products`, `faqs`, `pages`, `settings`, dan `seo-audit`. |
| `write:content` | Menambah, mengubah, atau menghapus Berita, Produk, Lini Merek, FAQ, serta membuat/mengubah Halaman Visual (`/p/<slug>` & blok bergaya Elementor). |
| `write:inquiries` | Mengubah status tindak lanjut (`baru`, `diproses`, `selesai`, `arsip`) dan catatan internal pada Pesan Masuk / Prospek Maklon. |
| `write:settings` | Mengubah pengaturan `site`, `vision`, `missions`, `certifications`, `maklonTerms`, `analytics` (GTM/GA4/Pixel), dan `seoGeo` (`/llms.txt`). |

---

## 3. Koneksi Cepat ke Platform AI

### A. Model Context Protocol (MCP — Claude Code, Antigravity, Cursor, Hermes)
Tambahkan konfigurasi berikut pada pengaturan MCP client Anda:

```json
{
  "mcpServers": {
    "besuki-cms": {
      "type": "http",
      "url": "http://localhost:3101/api/v1/mcp",
      "headers": {
        "Authorization": "Bearer bsk_live_ISI_TOKEN_ANDA"
      }
    }
  }
}
```

**9 Tool MCP yang Tersedia Otomatis:**
1. `besuki_get_overview` (`read`) — Statistik ringkas & skor 5 pilar SEO/AEO/GEO/AIO/SXO.
2. `besuki_get_all_content` (`read`) — Snapshot lengkap seluruh isi website Besuki.
3. `besuki_list_inquiries` (`read`) — Daftar pesan masuk & penawaran maklon (`status`, `q`).
4. `besuki_update_inquiry` (`write:inquiries`) — Ubah status & catatan pesan masuk (`id`, `status`, `notes`).
5. `besuki_create_article` (`write:content`) — Buat draf atau terbitkan berita (`title`, `tag`, `excerpt`, `body`, `status`).
6. `besuki_create_faq` (`write:content`) — Tambah FAQ Umum atau Maklon (`group_type`, `question`, `answer`).
7. `besuki_create_landing_page` (`write:content`) — Buat halaman baru `/p/<slug>` (`title`, `slug`, `subtitle`, `buttonLabel`, `buttonHref`).
8. `besuki_get_seo_audit` (`read`) — Laporan audit 5 pilar lengkap beserta rekomendasi perbaikan.
9. `besuki_update_setting` (`write:settings`) — Ubah pengaturan perusahaan/analitik/SEO (`key`, `value`).

### B. ChatGPT Custom GPT Actions
1. Gunakan fitur **Import from URL** dengan alamat: `http://localhost:3101/api/v1/openapi.json` *(gunakan domain publik saat sudah di-deploy)*.
2. Pilih metode autentikasi **Bearer Token** dan masukkan `bsk_live_...`.

---

## 4. Referensi Lengkap REST API v1

### `GET /api/v1/overview` (Scope: `read`)
Mengembalikan status sistem, identitas token aktif, statistik kotak pesan/kunjungan 7 hari, dan ringkasan skor 5 pilar optimasi.

### `GET /api/v1/content` (Scope: `read`)
Mengembalikan seluruh data publik website yang dipakai oleh `web/` (`site`, `vision`, `missions`, `certifications`, `maklonTerms`, `productList`, `brandLines`, `articles`, `gallery`, `generalFaqs`, `faqs`, `jobs`, `analytics`, `seoGeo`, `pageLayouts`).

### `GET /api/v1/inquiries` & `PATCH /api/v1/inquiries`
- **`GET`** (Scope: `read`): Query opsional `?status=baru|diproses|selesai|arsip`, `?q=kata_kunci`, `?limit=50`.
- **`PATCH`** (Scope: `write:inquiries`):
  ```json
  {
    "id": 1,
    "status": "diproses",
    "notes": "Sudah dikirim katalog harga & penawaran sampel 250g."
  }
  ```

### `GET / POST / PATCH / DELETE /api/v1/articles`
- **`GET`** (Scope: `read`): Query opsional `?status=published|draft`.
- **`POST`** (Scope: `write:content`):
  ```json
  {
    "title": "Standarisasi Kualitas Serat Abon Sapi Besuki",
    "tag": "Berita",
    "date_label": "26 Desember 2026",
    "img": "/img/generated/abon-frying-fibers.jpg",
    "excerpt": "Proses perebusan 6 jam dan penyuwiran searah serat menghasilkan tekstur abon yang ringan dan renyah.",
    "body": [
      "Paragraf pembuka artikel...",
      "Paragraf penjelasan berikutnya..."
    ],
    "status": "published"
  }
  ```
- **`PATCH`** (Scope: `write:content`): Kirim `id` atau `slug` beserta field yang ingin diubah.
- **`DELETE`** (Scope: `write:content`): `?id=<id_artikel>`.

### `GET / POST / PATCH /api/v1/products`
- **`GET`** (Scope: `read`): Mengembalikan `{ products, brands }`.
- **`POST`** (Scope: `write:content`):
  - Tambah produk utama: `{ "name": "...", "summary": "...", "description": ["..."], "facts": [{"label":"Komposisi","value":"..."}] }`
  - Tambah lini merek: `{ "entity": "brand", "name": "Super 99 Gold", "meat": "Abon sapi", "variants": "Manis, Pedas", "product_slug": "abon-sapi" }`
- **`PATCH`** (Scope: `write:content`): Perbarui produk berdasarkan `id` atau `slug`.

### `GET / POST / DELETE /api/v1/faqs`
- **`GET`** (Scope: `read`): Mengembalikan seluruh FAQ Umum & Maklon.
- **`POST`** (Scope: `write:content`): `{ "group_type": "maklon", "question": "...", "answer": "..." }`.
- **`DELETE`** (Scope: `write:content`): `?id=<id_faq>`.

### `GET / POST / PUT /api/v1/pages` (Visual Page Builder API)
- **`GET`** (Scope: `read`): Tanpa parameter mengembalikan daftar 18 halaman bawaan + halaman kustom; dengan `?path=/maklon` mengembalikan detail kustomisasi elemen & blok pada halaman tersebut.
- **`POST`** (Scope: `write:content`): Membuat halaman baru di `/p/<slug>`:
  ```json
  {
    "title": "Katalog Hampers Abon Perusahaan",
    "subtitle": "Pilihan paket toples eksklusif bersertifikat BPOM & Halal untuk bingkisan korporat.",
    "buttonLabel": "Pesan Hampers",
    "buttonHref": "https://wa.me/6285124669498"
  }
  ```
- **`PUT`** (Scope: `write:content`): Memodifikasi elemen spesifik (`elements`) atau menyisipkan blok visual (`customBlocks` bertipe `hero | split | cards | stats | banner | faq | cta`) pada halaman mana pun:
  ```json
  {
    "path": "/",
    "elements": {
      "sec-0:h1-0": { "text": "Abon Asli Dapur Besuki Sejak 1984." }
    },
    "customBlocks": [
      {
        "id": "blk-promo-1",
        "type": "banner",
        "position": "top",
        "bg": "amber",
        "badge": "Info Kemitraan",
        "title": "Slot sampel maklon bulan ini telah dibuka",
        "subtitle": "Hubungi tim B2B kami untuk jadwal konsultasi resep.",
        "buttonLabel": "Ajukan Sampel",
        "buttonHref": "/maklon/penawaran"
      }
    ]
  }
  ```

### `GET / PUT /api/v1/settings`
- **`GET`** (Scope: `read`): Mengembalikan `site`, `vision`, `missions`, `certifications`, `maklonTerms`, `analytics`, dan `seoGeo`.
- **`PUT`** (Scope: `write:settings`): `{ "key": "seoGeo", "value": { ... } }`.

### `GET /api/v1/seo-audit` (Scope: `read`)
Mengembalikan skor *real-time* 0–100 untuk `SEO`, `AEO`, `GEO`, `AIO`, dan `SXO` beserta status lulus/gagal tiap indikator.

---

## 5. Kode Status & Penanganan Galat

| HTTP Status | Kode Error | Arti |
| :---: | :--- | :--- |
| `200` / `201` | — | Permintaan berhasil diproses. |
| `401` | `missing_authentication` / `invalid_token` / `token_expired` | Token belum dikirim, salah, atau sudah kedaluwarsa. |
| `403` | `token_disabled` / `insufficient_scope` | Token sedang dijeda atau tidak memiliki scope yang dibutuhkan. |
| `404` | `not_found` | Data dengan ID/slug tersebut tidak ditemukan. |
| `409` | `conflict` | Slug artikel/produk/halaman sudah digunakan. |
| `422` | `validation_error` | Field wajib belum lengkap atau format tidak sesuai. |
