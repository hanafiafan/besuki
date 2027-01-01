# Besuki — CV Besuki Jaya Hanuris Sejahtera

Repository aplikasi website company profile dan panel admin/CMS **CV Besuki Jaya Hanuris Sejahtera (BJHS)** — produsen abon sapi dan abon ayam sejak 1984 dari Besuki, Ampel, Boyolali.

| Proyek | Direktori | Stack | Localhost / Live |
| :--- | :--- | :--- | :--- |
| **Website Utama** | [`web/`](./web) | Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis | `http://localhost:3000` / https://prod1.besukijaya.co.id |
| **Panel Admin & CMS** | [`admin/`](./admin) | Next.js 16, React 19, TypeScript, Tailwind CSS 4, SQLite (`node:sqlite`) | `http://localhost:3100` |

## Menjalankan Secara Lokal

### 1. Website Utama (`web/`)
```powershell
Set-Location web
npm run dev
```
Buka `http://localhost:3000`.

### 2. Panel Admin & CMS Terpisah (`admin/`)
```powershell
Set-Location admin
npm run dev
```
Buka `http://localhost:3100`.

## Validasi & Build

```powershell
Set-Location web; npm run lint; npm run build
Set-Location ..\admin; npm run lint; npm run build
```
