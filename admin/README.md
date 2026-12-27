# Besuki Panel Admin & CMS (`admin/`)

Aplikasi panel admin dan CMS mandiri untuk **CV Besuki Jaya Hanuris Sejahtera (BJHS)** — terpisah penuh dari website publik (`web/`).

## Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4
- SQLite bawaan Node.js (`node:sqlite`, tanpa server database eksternal) di `data/besuki-cms.db`
- Autentikasi cookie sesi bertanda tangan HMAC-SHA256 + hash kata sandi `scrypt`

## Menjalankan di Localhost

```powershell
Set-Location admin
npm run dev
```

Buka **`http://localhost:3100`**.

Akun bawaan localhost (segera ganti sebelum produksi):
- Email: `admin@besukijaya.co.id`
- Kata sandi: `BesukiAdmin2026!`

## Koneksi AI, Token API & Server MCP

Buat token `bsk_live_...` melalui menu **Advanced → Token API & Koneksi AI (`/api-ai`)**.
- REST API v1: `/api/v1/...`
- OpenAPI 3.1.0: `/api/v1/openapi.json`
- MCP HTTP Server: `POST /api/v1/mcp`
- Dokumentasi lengkap: [`docs/API-DAN-KONEKSI-AI.md`](./docs/API-DAN-KONEKSI-AI.md)

## Koneksi dengan Website Utama (`web/`)

Atur di `web/.env.local`:
```env
CMS_API_URL=http://localhost:3100
INQUIRY_WEBHOOK_URL=http://localhost:3100/api/public/inquiries
INQUIRY_WEBHOOK_SECRET=besuki-local-secret
CMS_REVALIDATE_SECRET=besuki-local-secret
```
