# Situs Besuki (Next.js)

Profil perusahaan interaktif CV Besuki Jaya Hanuris Sejahtera. Next.js 16, React 19, TypeScript, Tailwind 4, GSAP, dan Lenis.

## Menjalankan

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run lint
```

## Variabel lingkungan

Salin `.env.example` menjadi `.env.local` bila perlu pengaturan khusus.

| Nama | Guna | Bila kosong |
|---|---|---|
| `INQUIRY_WEBHOOK_URL` | Alamat webhook penerima formulir (mis. API backend) | Lanjut ke Resend, atau arahkan pengunjung ke WhatsApp |
| `INQUIRY_WEBHOOK_SECRET` | Header opsional `X-Webhook-Secret` untuk otentikasi webhook | Tidak dikirim |
| `RESEND_API_KEY` | API key Resend untuk kirim formulir langsung ke email | Formulir memakai mode WhatsApp terstruktur |
| `INQUIRY_TO_EMAIL` | Alamat email tujuan formulir (khusus mode Resend) | `besukijayahanuris@gmail.com` |
| `INQUIRY_FROM_EMAIL` | Alamat pengirim email terverifikasi di Resend | `Website Besuki <onboarding@resend.dev>` |
| `NEXT_PUBLIC_SITE_URL` | Alamat situs untuk canonical, sitemap, dan robots | `https://prod1.besukijaya.co.id` |
| `NEXT_PUBLIC_WHATSAPP` | Nomor WhatsApp, format `62...` | Nomor di `lib/data.ts` |

## Letak isi

- `lib/data.ts`: semua teks, izin, produk, berita, dan lowongan.
- `lib/nav.ts`: menu, tab halaman, dan peta situs di footer.
- `components/sections`: bagian halaman. `components/ui`: komponen bersama.

## Aturan desain

- Lebar isi memakai `.container-site`, supaya tepi kiri dan kanan semua halaman sejajar.
- Di beranda, hanya bagian dapur (`Kitchen`) yang mengunci guliran.
- Teks dan formulir tidak diikat ke posisi gulir. Setiap gerak harus punya keadaan diam untuk `prefers-reduced-motion`.
- Teks terkecil 12px, kontras minimal 4,5:1.
- Satu ajakan utama per halaman lewat `CtaPanel`; footer tidak memuat ajakan.
