# Changelog — Elisabeth's Kitchen Ecosystem

Seluruh perubahan penting pada proyek ini dicatat mengikuti standar [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan [Semantic Versioning](https://semver.org/).

## [1.3.1] - 2026-12-26
### Added
- **Kontrol Edit, Aktif/Nonaktif & Hapus Voucher Khusus Owner (`app/admin/voucher.html`):** Menambahkan tombol **Edit**, **Aktif/Nonaktif**, dan **Hapus** pada Daftar Kode Voucher Aktif & Referral yang hanya terbuka untuk **Owner** (tercatat di Audit Log), sedangkan di **Mode Admin CS** tetap terkunci (`Khusus Owner`) agar pekerja tidak bebas mengubah atau menghapus kode promo.

## [1.3.0] - 2026-12-26
### Added
- **Sistem Backup, Restore & Disaster Recovery (`app/owner/pengaturan.html` & `scripts/backup.cjs`):**
  - Panel **Backup & Disaster Recovery** di Mode Owner: 1-klik **Download Full Backup (.JSON)** mencakup seluruh 15 entitas data, **Restore 1-Klik** dari file backup eksternal (validasi format + tercatat Audit Log), serta **Auto-Snapshot Lokal (5 titik pemulihan / Rollback cepat)**.
  - Script otomasi server **`scripts/backup.cjs`** (siap dijadwalkan di Windows Task Scheduler / Cron Job jam 01:00 & 21:15 WIB) dengan auto-rotasi retensi 30 hari ke folder `backups/`.

## [1.2.4] - 2026-12-26
### Added
- **Konfirmasi Kirim Keyboard-Only (`Enter` 2x) pada Live Chat (`app/admin/chat.html` & `app/pelanggan/chat.html`):** Menekan `Enter` pertama memunculkan banner konfirmasi kuning tanpa langsung mengirim pesan; menekan `Enter` kedua langsung mengirim pesan tanpa perlu memegang mouse (`Shift+Enter` untuk baris baru, `Esc` atau lanjut ketik untuk batal).

## [1.2.3] - 2026-12-26
### Added
- **18 Template Auto-Text + Shortcut `#` Autocomplete (`app/admin/chat.html` & `app/shared/storage.js`):** Admin CS cukup mengetik `#` di kolom balasan (contoh: `#halo`, `#halo-baru`, `#menu`, `#harga`, `#trial`, `#promo`, `#bayar`, `#cuti`, `#cuti-acc`, `#area`, `#apartemen`, `#jam`, `#rantang`, `#alergi`, `#maaf`, `#telat`, `#followup`, `#tutup`) untuk memunculkan daftar pilihan instan (bisa filter ketikan & pilih pakai panah Atas/Bawah + Enter atau klik), plus fitur tambah shortcut `#` custom.

## [1.2.2] - 2026-12-26
### Fixed
- **Format Baris Baru (`\n`) pada Live Chat (`app/shared/style.css`, `app/admin/chat.html`, `app/pelanggan/chat.html`):** Menambahkan `white-space: pre-wrap` pada isi bubble chat serta *HTML escaping* aman dan input `textarea` multi-baris di sisi pelanggan sehingga pesan Auto-Text (daftar menu, paket, promo) dan pesan manual tampil rapi per baris.

## [1.2.1] - 2026-12-26
### Added
- **Peta Interaktif Pin Alamat (`app/pelanggan/pin-alamat.html`):** Menampilkan peta visual interaktif (Leaflet + OpenStreetMap, tanpa biaya API key) di dalam halaman tempat pelanggan dapat langsung **mengetuk atau menggeser pin** ke depan pagar rumah/lobby apartemen, otomatis memvalidasi zona Jakarta & Tangerang, tombol Deteksi GPS, dan tautan cek di Google Maps.
- **Tombol Pin Map di Admin CS (`app/admin/kelola-customer.html`):** Admin CS dapat langsung membuka titik pin alamat setiap pelanggan dalam 1 klik.

## [1.2.0] - 2026-12-26
### Added
- **Potongan Khusus Pelanggan oleh Admin CS (`app/admin/voucher.html`):** Admin CS kini bisa langsung menginput potongan harga per pelanggan (dengan limit aman maks Rp 150.000 & alasan wajib) yang otomatis memotong invoice `UNPAID` pelanggan atau tersimpan sebagai kredit tagihan berikutnya, dan seluruhnya tercatat di **Audit Log Owner**.
- **Auto-Text / Quick Reply Dinamis di Live Chat CS (`app/admin/chat.html`):** Tombol 1-klik Auto-Text untuk *Menu Hari Ini & Besok*, *Daftar Paket & Harga*, *Promo & Voucher Aktif* (otomatis menarik data live dari database), *Aturan Cuti & Libur*, *Area Layanan*, *Deposit Rantang*, tombol *Salin*, serta fitur **+ Tambah Template** custom.

## [1.1.3] - 2026-12-26
### Changed
- **Cetak Resi Manual + Kirim Langsung ke WA User:** Menonaktifkan popup cetak otomatis (`window.print()`) saat bayar agar lebih nyaman. Resi tetap diterbitkan otomatis dan dapat dicetak/simpan PDF secara manual kapan saja, serta ditambahkan tombol **Kirim Resi ke WA User** langsung ke nomor WhatsApp pelanggan terkait di Mode Owner → Keuangan.

## [1.1.2] - 2026-12-26
### Added
- **Auto-Cetak Resi Pembayaran (`app/pelanggan/invoice.html` & `app/owner/keuangan.html`):** Saat pelanggan menyelesaikan pembayaran QRIS/VA, sistem otomatis menerbitkan nomor resi (`RCP-*`), membuka modal Resi Pembayaran Lunas, dan langsung memicu dialog **Cetak / Simpan PDF** (layout bersih tanpa sidebar) plus tombol **Kirim Resi ke WA**. Tombol **Lihat / Cetak Resi** juga tersedia untuk seluruh transaksi lunas di Mode Pelanggan dan Mode Owner.

## [1.1.1] - 2026-12-26
### Changed
- **Penyederhanaan Desain Dashboard Aplikasi & Admin (`app/shared/style.css`):** Menghapus font serif dekoratif pada panel operasional, mengganti seluruh tipografi dashboard ke sans-serif standar yang ringan dan mudah dibaca (`Plus Jakarta Sans` / sistem), beralih ke palet netral bersih (`#F8FAFC` / `#FFFFFF` / border `#E2E8F0`), sidebar putih profesional, tabel dengan *row hover* dan *pill badge* lembut, serta menjaga tampilan *Editorial Luxury* khusus pada Website Publik.

## [1.1.0] - 2026-12-26
### Added
- **Marketing, Ads & Tracking Pixel Suite (Mode Owner → Pengaturan Sistem & Website Publik):**
  - Input & aktivasi otomatis **Meta (Facebook/Instagram) Pixel ID**, **Meta Domain Verification**, **Meta Conversions API (CAPI) Token**, **Google Analytics 4 (GA4)**, **Google Ads Conversion ID**, **GTM**, dan **TikTok Pixel ID**.
  - Event tracking otomatis: `PageView`, `ViewContent`, `CalculateSavings`, `Lead` (Form Inquiry & tombol WA), dan `Purchase` (Invoice QRIS/VA lunas).
  - **UTM Campaign Link Builder** (FB/IG/Google/TikTok) + **Lead Attribution Log** + opsi penyertaan sumber kampanye UTM ke pesan WA Inquiry.
- **Mobile-First UX Upgrade:**
  - **Website Publik:** Tabel paket berubah menjadi tumpukan vertikal rapi di layar HP (`≤ 720px`), kalender & kalkulator lebih ringkas, tombol WA penuh di bawah tanpa menutup konten.
  - **Aplikasi 5 Peran:** Sticky top bar dengan tombol **Menu Drawer** + **Sticky Bottom Navigation Bar** khusus jempol untuk akses cepat di HP.

## [1.0.0] - 2026-12-26
### Added
- **Pilar 1 — Website Publik (`website/`):**
  - Single-page landing *Editorial Luxury* (7 section: Hero dengan *slow crossfade* foto editorial, Intro & Fakta, Katalog Paket Trial 3–5 Hari / Personal / 2–4 Orang / Add-on + **Kalkulator Hemat Interaktif**, Kalender Menu Bulanan default libur **Sabtu & Minggu** + libur custom, Surat Dapur & Material Study, Testimoni tersensor otomatis `Ibu S***h A.`, FAQ, dan Form Inquiry Cascading Jakarta/Tangerang → Auto WhatsApp).
  - Halaman legal `privacy.html` (UU PDP & Play Store), `terms.html`, `404.html`, `.htaccess`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, dan JSON-LD Schema.
- **Pilar 2 — Core Aplikasi & 5 Peran (`app/`):**
  - `app/login.html` + `app/shared/` (`style.css`, `storage.js` 12 entitas data, `auth.js` RBAC, `shell.js`, `wa-helper.js`, `manifest.json`, `sw.js` dengan *Smart Media Cache Auto-Purge* LRU 25 MB).
  - **Mode Pelanggan (9 halaman):** Dashboard, Kalender & Cuti Reguler Auto-Approve (H-1 < 20.00 WIB) + Cuti Darurat → Chat, Preferensi Dual Input, Pin Alamat (Rumah & Apartemen), Review +6 jam, Chat 3 Konteks, Invoice QRIS/VA auto-reconcile, Lacak POD, dan Referral + Hapus Akun (UU PDP).
  - **Mode Dapur & Packing (4 halaman):** Kitchen Manifest Harian (+ Feedback QC), Cetak Label Barcode Thermal 80mm per klaster, Serah Terima 42 Kurir, dan Terima & Audit Rantang Kembali.
  - **Mode Kurir (4 halaman):** Dashboard Shift (Stop vs Paket + Rescue), Mode Marathon Google Maps Batch 10, Kamera POD Live-Only + Watermark + Geofencing 100m + Offline Queue, dan Rekap Wadah.
  - **Mode Admin CS (7 halaman):** Dashboard Tugas, Live Chat 3 Tab (4 Admin Claim & Handover + WABA Masked), Onboarding & Kelola Customer (*Assisted Entry*), Kalender Menu & Libur Custom, Moderasi Review (ACC ke Website / SKIP ke Dapur), Report Kurir & Rescue, serta Voucher.
  - **Mode Owner (7 halaman):** Dashboard Bisnis & Omset, Master Pelanggan (+ Export CSV tercatat Audit Log), Keuangan & Buku Deposit, Staff/Kurir/Broadcast, Audit Rantang & Refund Deposit Rp 150.000, Audit Log Keamanan (*immutable*), dan Pengaturan Sistem.
- **Distribusi Play Store & Packaging:**
  - Konfigurasi Capacitor terpisah (`capacitor.customer.config.json` & `capacitor.courier.config.json`) untuk mencegah penolakan izin *Background Location*.
  - Paket produksi siap ekstrak `elisabeths-kitchen-v1.0.0.zip`.

### Verified
- Browser Inspection (`taste-skill/inspect.mjs`): **0 FAIL** pada Desktop (1440px), Tablet (768px), dan Mobile (390px).
- Automated Route Smoke Test: seluruh clean URLs Website & 5 Peran Aplikasi mengembalikan HTTP 200 dan 404 custom berfungsi normal.

## [0.1.0] - 2026-12-26
### Added
- Master Blueprint `v2.0.0`, local dev server (`dev.cjs` & `start-dev.bat`), `.gitignore`, `.env.example`, dan inisialisasi folder `docs/`.
