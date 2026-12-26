# Catering Cloud Ecosystem (`catering-cloud-ecosystem`)

**Versi Template:** `v1.3.2` · **Tipe:** White-Label Master Template (Skala 2.000+ Rumah/Hari)

Template ekosistem digital *end-to-end* untuk bisnis katering harian berlangganan — memisahkan **Website Publik** (*Editorial Luxury*) dengan **Aplikasi Operasional 5 Peran** yang bersih, *mobile-first*, dilengkapi **Marketing Pixel Suite (Meta/GA4/TikTok/UTM)**, **Backup & Disaster Recovery**, serta siap dibungkus ke Google Play Store (Capacitor).

> **Catatan Demo:** Konten sampel bawaan di template ini menggunakan studi kasus *Elisabeth's Kitchen* (Jakarta & Tangerang) dan dapat diganti menjadi brand katering apa pun dalam hitungan menit.

---

## Arsitektur 2 Pilar & 5 Peran

1. **Pilar 1 — Website Publik (`website/`)**
   - Single-page *Editorial Luxury* (Hero *slow crossfade*, Paket Trial 3–5 Hari, Personal 1 Orang, 2–4 Orang, Add-on, **Kalkulator Hemat Interaktif**, Kalender Menu Bulanan libur default Sabtu–Minggu + custom, Testimoni tersensor otomatis, FAQ, dan Form Inquiry Cascading → Auto WhatsApp).
   - Halaman legal (`privacy.html`, `terms.html`, `404.html`), Technical SEO (`.htaccess`, `robots.txt`, `sitemap.xml`, JSON-LD), serta auto-injection **Meta/Facebook Pixel, GA4, GTM, TikTok Pixel, & UTM Attribution**.
2. **Pilar 2 — Aplikasi Operasional (`app/`)**
   - **Mode Pelanggan (9 halaman):** Dashboard kuota, Kalender & Cuti Auto-Approve (H-1 < 20.00 WIB), Preferensi Dual Input, Peta Interaktif Pin Pagar/Apartemen, Review Harian (+6 jam), Chat CS 3 Konteks, Invoice QRIS/VA + Resi Manual, Lacak POD, Referral & Hapus Akun (UU PDP).
   - **Mode Dapur & Packing (4 halaman):** Kitchen Manifest Harian (+ Feedback QC), Cetak Label Barcode Thermal 80mm per klaster kurir, Serah Terima Kurir, Terima & Audit Rantang Kembali.
   - **Mode Kurir (4 halaman):** Dashboard Shift (Stop vs Paket + Rescue), Mode Marathon Google Maps Batch 10, Kamera POD Live-Only + Watermark + Geofencing 100m + Offline Queue, Rekap Wadah.
   - **Mode Admin CS (7 halaman):** Dashboard Tugas, Live Chat 3 Tab (4 Admin Claim + WABA Masked + 18 Shortcut `#` Auto-Text + Konfirmasi `Enter` 2x), Onboarding & Kelola Customer, Kalender Menu & Libur Custom, Moderasi Review (ACC ke Web / SKIP ke Dapur), Report Kurir, Potongan Pelanggan (limit aman + Audit Log).
   - **Mode Owner (7 halaman + inherit Admin & Dapur):** Dashboard Bisnis & Omset, Master Database (+ Export CSV), Keuangan & Kirim Resi ke WA User, Staff/Kurir/Broadcast, Audit Rantang & Refund Deposit, Audit Log Keamanan (*immutable*), Pengaturan Sistem (**Facebook Pixel / Ads Suite** & **Backup/Restore Disaster Recovery**).

---

## Cara Menggunakan Template untuk Brand Baru (White-Label)

1. Ganti nama brand, teks, dan foto di `website/index.html`, `website/images/`, `website/privacy.html`, dan `website/terms.html`.
2. Sesuaikan area layanan (`SERVICE_AREAS`), paket harga, dan nomor WhatsApp admin di `website/js/main.js` dan `app/shared/storage.js`.
3. Perbarui `appId` dan `appName` di `capacitor.customer.config.json` dan `capacitor.courier.config.json` sebelum build Play Store.
4. Salin `.env.example` menjadi `.env` untuk konfigurasi environment produksi.

---

## Cara Menjalankan Lokal

```bash
# Jalankan server lokal (zero-dependency, mendukung Clean URLs)
npm run dev
# atau klik ganda: start-dev.bat
```

- **Website Publik:** `http://localhost:5050/`
- **Aplikasi (5 Peran):** `http://localhost:5050/app/login`
- **Backup Server Manual:** `npm run backup`

---

## Struktur Direktori Utama

```text
catering-cloud-ecosystem/
├── website/                        # Pilar 1: Website Publik + SEO + Legal
├── app/
│   ├── login.html                  # Login & RBAC Role Routing
│   ├── shared/                     # Style, Storage (15 entitas), Auth, Shell, WA, PWA SW
│   ├── pelanggan/                  # Mode Pelanggan (9 halaman)
│   ├── dapur/                      # Mode Dapur & Packing (4 halaman)
│   ├── kurir/                      # Mode Kurir (4 halaman)
│   ├── admin/                      # Mode Admin CS (7 halaman)
│   └── owner/                      # Mode Owner (7 halaman)
├── docs/                           # CHANGELOG, RELEASE_NOTES, API_SCHEMA, RUNBOOK
├── scripts/                        # Automated Backup (backup.cjs)
├── capacitor.customer.config.json  # Profil Build Play Store (App Pelanggan)
├── capacitor.courier.config.json   # Profil Build Internal (APK Kurir)
├── BLUEPRINT_SITEMAP.md            # Master Blueprint v2.0.0
├── dev.cjs & start-dev.bat         # Local Dev Runner (Port 5050)
└── package.json
```

---

## Dokumentasi & Standar Rilis
- [Master Blueprint v2.0.0](BLUEPRINT_SITEMAP.md)
- [Changelog (SemVer)](docs/CHANGELOG.md)
- [Release Notes](docs/RELEASE_NOTES.md)
- [API & Database Schema](docs/API_SCHEMA.md)
- [Operational Runbook & Disaster Recovery](docs/RUNBOOK.md)
