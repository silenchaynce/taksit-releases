# TakSit Desktop — Halaman Resmi Produk

Landing page statis untuk **TakSit Desktop** (asisten siaran live, sensor kata pantangan otomatis, dan penerjemah layar real-time untuk kreator dan gamer Windows).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Deploy ke GitHub Pages (Repo Publik Terpisah)

1. Inisialisasi git di dalam folder `landing/` ini:
   ```bash
   cd landing
   git init -b main
   git add .
   git commit -m "Initial TakSit public landing page"
   ```
2. Hubungkan ke repository GitHub publik baru Anda lalu push:
   ```bash
   git remote add origin https://github.com/USERNAME/REPO-LANDING.git
   git push -u origin main
   ```
3. Buka **Settings > Pages** pada repo GitHub tersebut, ubah **Source** ke **GitHub Actions**. Workflow `.github/workflows/deploy.yml` akan otomatis membangun dan menerbitkan situs ke `https://USERNAME.github.io/REPO-LANDING/`.

## Cara Pindah ke Domain Sendiri (Custom Domain)

Konfigurasi path build sudah menggunakan jalur relatif `./` sehingga tidak perlu ubah kode saat pindah domain:

1. Ubah `public/CNAME.example` menjadi `public/CNAME` dan isi dengan domain Anda (contoh: `taksit.id`).
2. Perbarui nilai `publicSiteUrl` di `src/config/site.ts`.
3. Arahkan DNS A/CNAME domain Anda menuju GitHub Pages, lalu aktifkan **Enforce HTTPS** di **Settings > Pages**.
4. Pastikan origin domain baru tersebut ikut didaftarkan di variabel lingkungan portal (`ALLOWED_LANDING_ORIGINS`) agar sinkronisasi katalog dan Playground tetap mengizinkan permintaan dari domain baru.
