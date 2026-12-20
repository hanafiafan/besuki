# Besuki — CV Besuki Jaya Hanuris Sejahtera

Repository ini memisahkan dua proyek website company profile untuk **CV Besuki Jaya Hanuris Sejahtera (BJHS)**:

| Proyek | Direktori | Stack | Live Production |
| :--- | :--- | :--- | :--- |
| **Preview 1 (Interactive Web)** | [`web/`](./web) | Next.js 16, React, TypeScript, Tailwind CSS, GSAP | https://prod1.besukijaya.co.id |
| **Preview 2 (Corporate Edition)** | [`laravel/`](./laravel) | Laravel 13, Blade, Enterprise CSS | https://prod2.besukijaya.co.id |

## Menjalankan Secara Lokal

### 1. Proyek Next.js (`web/`)
```powershell
Set-Location web
npm install
npm run dev
```

### 2. Proyek Laravel (`laravel/`)
```powershell
Set-Location laravel
composer install
php artisan migrate
php artisan serve --port=4174
```

Untuk mengekspor versi statis Laravel sebelum deploy ke Vercel:
```powershell
php laravel/scripts/export-static.php
```
