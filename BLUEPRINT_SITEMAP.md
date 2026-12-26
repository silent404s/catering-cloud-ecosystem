# BLUEPRINT ARSITEKTUR, SITEMAP & STANDAR ENGINEERING
## *Elisabeth's Kitchen — Enterprise Cloud & Mobile Ecosystem (2.000+ Rumah/Hari)*

| Metadata Dokumen | Keterangan |
|:---|:---|
| **Versi Dokumen** | `v2.0.0` (Master Blueprint — Audit & Enterprise Upgrade) |
| **Status** | Final / Siap Eksekusi |
| **Skala Target** | 2.000+ Rumah/Hari · 42 Kurir · 4 Admin CS · Tim Dapur & Packing |
| **Area Layanan** | Jakarta (5 Kota) & Tangerang (Kota, Tangsel, Kabupaten / PIK 2) |
| **Riwayat Revisi** | `v1.0.0` Draft awal 2 Pilar → `v2.0.0` Penambahan Role Dapur/Packing, Paket Trial & Personal, Auto-Approve Cuti, WABA Masking, Pemisahan App Play Store, Skema Produksi, UU PDP, & Standar Engineering/Release Profesional |

---

## Daftar Isi
1. [Ringkasan Eksekutif Arsitektur (2 Pilar & 5 Peran)](#1-ringkasan-eksekutif-arsitektur-2-pilar--5-peran)
2. [Diagram Arsitektur Sistem](#2-diagram-arsitektur-sistem)
3. [Sitemap: Pilar 1 — Website (Landing Page Publik)](#3-sitemap-pilar-1--website-landing-page-publik)
4. [Sitemap: Pilar 2 — Aplikasi (5 Peran Operasional)](#4-sitemap-pilar-2--aplikasi-5-peran-operasional)
5. [Matriks Peran & Hak Akses Aplikasi (RBAC)](#5-matriks-peran--hak-akses-aplikasi-rbac)
6. [Sistem Review Harian & Pipeline Perbaikan](#6-sistem-review-harian--pipeline-perbaikan)
7. [Sistem Preferensi Makanan, Alergi (Dual Input) & Siklus Rantang](#7-sistem-preferensi-makanan-alergi-dual-input--siklus-rantang)
8. [Area Layanan & Zona Pengiriman](#8-area-layanan--zona-pengiriman)
9. [Protokol Bukti Foto POD, Anti-Fraud & Navigasi Google Maps](#9-protokol-bukti-foto-pod-anti-fraud--navigasi-google-maps)
10. [Sistem Live Chat Multi-Admin (4 Admin), WABA Masking & Notifikasi](#10-sistem-live-chat-multi-admin-4-admin-waba-masking--notifikasi)
11. [Arsitektur Data, Skema Storage (Prototipe → Produksi) & Keamanan UU PDP](#11-arsitektur-data-skema-storage-prototipe--produksi--keamanan-uu-pdp)
12. [Perencanaan Aplikasi Mobile, Distribusi Play Store & Optimasi Zero-Lag](#12-perencanaan-aplikasi-mobile-distribusi-play-store--optimasi-zero-lag)
13. [Standar Engineering Profesional, Versioning & Release Management](#13-standar-engineering-profesional-versioning--release-management)
14. [Struktur File & Direktori Proyek](#14-struktur-file--direktori-proyek)

---

## 1. Ringkasan Eksekutif Arsitektur (2 Pilar & 5 Peran)

Ekosistem Elisabeth's Kitchen dirancang dalam **2 Pilar Utama** dengan pemisahan distribusi aplikasi yang patuh kebijakan **Google Play Store** serta aman untuk skala operasional 2.000+ rumah/hari:

```
                  [ Elisabeth's Kitchen Ecosystem ]
                                 │
          ┌──────────────────────┴──────────────────────┐
          ▼                                             ▼
 ┌────────────────────┐                   ┌─────────────────────────────┐
 │  PILAR 1:          │                   │  PILAR 2:                   │
 │  WEBSITE PUBLIK    │                   │  APLIKASI (5 PERAN)         │
 │                    │                   │                             │
 │  Untuk:            │                   │  A. App Pelanggan (Publik)  │
 │  Calon Pelanggan   │                   │     • Rilis Google Play     │
 │  (Tanpa Login)     │                   │     • Tanpa izin BG GPS     │
 │                    │                   │                             │
 │  Tujuan:           │                   │  B. App/Web Internal Ops    │
 │  Branding, Menu,   │                   │     • Kurir (APK Khusus)    │
 │  Harga & Trial,    │                   │     • Dapur & Packing (Web) │
 │  Konversi via WA   │                   │     • Admin CS (Web/PWA)    │
 └────────────────────┘                   │     • Owner (Web/PWA)       │
                                          └─────────────────────────────┘
```

> [!IMPORTANT]
> **Prinsip Pemisahan:**
> 1. **Website Publik:** Etalase tanpa login untuk akuisisi pelanggan baru, informasi paket/trial, kalender menu berjalan, testimoni tersensor, dan konversi ke WhatsApp.
> 2. **App Pelanggan (Play Store Publik):** Ringan (< 5 MB), tanpa izin sensitif *Background Location* agar lolos review Google Play Store tanpa hambatan.
> 3. **App/Web Operasional Internal:** Dipisah untuk 4 peran internal (**Kurir**, **Dapur & Packing**, **Admin CS**, **Owner**) dengan kontrol akses berbasis peran (*Server-Side RBAC*).

---

## 2. Diagram Arsitektur Sistem

```mermaid
graph TD
    subgraph "PILAR 1 — WEBSITE (Landing Page Publik)"
        W0["Single Page Landing + Legal"]
        W0 --- W1["Hero & About Us"]
        W0 --- W2["Katalog Paket, Trial & Harga"]
        W0 --- W3["Kalender Menu Bulanan"]
        W0 --- W4["Cerita & Filosofi"]
        W0 --- W5["Testimoni Tersensor"]
        W0 --- W6["FAQ"]
        W0 --- W7["Form Inquiry → Auto WA"]
        W0 --- W8["Privacy Policy & S&K"]
    end

    subgraph "PILAR 2 — APLIKASI (5 Peran via RBAC)"
        LOGIN["Login / OTP & Role Routing"]

        subgraph "Mode Pelanggan (App Publik)"
            CP1["Dashboard Pelanggan"]
            CP2["Review Makanan Harian"]
            CP3["Chat Admin CS (3 Konteks)"]
            CP4["Pin Alamat (Rumah/Apt)"]
            CP5["Kalender & Cuti Auto-Approve"]
            CP6["Preferensi & Alergi"]
            CP7["Invoice & Payment (QRIS/VA)"]
            CP8["Lacak Pengiriman"]
            CP9["Referral & Pengaturan Akun"]
        end

        subgraph "Mode Kurir (APK Internal)"
            CK1["Dashboard Kurir"]
            CK2["Mode Marathon Rute Cerdas"]
            CK3["Detail Antar & POD Live Camera"]
            CK4["Rekap Wadah ke Dapur"]
        end

        subgraph "Mode Dapur & Packing (Web/Tablet)"
            CD1["Kitchen Manifest Harian"]
            CD2["Cetak Label Barcode 80mm"]
            CD3["Serah Terima ke 42 Kurir"]
            CD4["Terima & Audit Rantang Kembali"]
        end

        subgraph "Mode Admin CS (Web/PWA)"
            CA1["Dashboard Tugas Harian"]
            CA2["Live Chat CS (WABA Masked)"]
            CA3["Kelola & Onboarding Customer"]
            CA4["Kelola Kalender Menu & Libur"]
            CA5["Kelola Review (ACC/SKIP)"]
            CA6["Cek Report Kurir"]
            CA7["Voucher & Promo"]
        end

        subgraph "Mode Owner (Web/PWA)"
            CO1["Dashboard Bisnis & Omset"]
            CO2["Inherit Semua Fitur Admin & Dapur"]
            CO3["Data Lengkap Pelanggan"]
            CO4["Laporan Keuangan & Rekonsiliasi"]
            CO5["Manajemen Staff, Dapur & Kurir"]
            CO6["Audit Rantang & Refund Deposit"]
            CO7["Audit Log Keamanan"]
            CO8["Pengaturan Sistem"]
        end

        LOGIN -->|Pelanggan| CP1
        LOGIN -->|Kurir| CK1
        LOGIN -->|Dapur| CD1
        LOGIN -->|Admin| CA1
        LOGIN -->|Owner| CO1
    end

    W7 -.->|"Auto Chat WA"| CA2
    CP3 <-->|"Real-time WABA/In-App"| CA2
    CP2 -->|"Submit Review"| CA5
    CA5 -->|"ACC Review"| W5
    CA5 -->|"SKIP → Perbaikan"| CD1
    CP6 -->|"Agregat Preferensi"| CD1
    CD3 -->|"Handover Paket"| CK1
    CK3 -->|"Foto POD + GPS"| CA6
    CK4 -->|"Rantang Kembali"| CD4
    CO2 -.->|"Inherit"| CA1
```

---

## 3. Sitemap: Pilar 1 — Website (Landing Page Publik)

**Tujuan:** Etalase informasi publik tanpa registrasi/login. Pengunjung melihat paket, trial, menu, dan testimoni lalu menghubungi admin via WhatsApp.

**Format:** Single-page landing page (7 section utama) + halaman legal pendukung (`privacy.html` & `terms.html` untuk kepatuhan Play Store & UU PDP).

**Arah Desain:** Editorial Luxury — tipografi murni (Playfair Display + Plus Jakarta Sans), palet Warm Oat + Deep Wine Maroon, tanpa emoticon berlebihan.

| No | Section | Fungsi | Fitur Kunci |
|:---|:---|:---|:---|
| 1 | **Hero & About Us** | Kesan pertama + cerita brand | • Headline editorial premium (pure typography).<br>• Cerita singkat Elisabeth's Kitchen: siapa kita & kenapa kami ada.<br>• Filosofi: tanpa MSG, rantang stainless 304, masakan rumahan premium.<br>• Floating WhatsApp CTA button (selalu muncul). |
| 2 | **Katalog Paket, Trial & Harga** | Tampilkan pilihan paket & kurangi hambatan beli | • **Paket Trial (Coba Rasa):** 3 Hari (Rp 295.000) / 5 Hari (Rp 475.000) — wadah food-grade sekali pakai, tanpa deposit.<br>• **Paket Personal (1 Orang — 2 Menu):** Rp 1.150.000/bulan (20 hari makan).<br>• **Paket 2 Orang (2 Menu):** Rp 1.650.000/bulan.<br>• **Paket 3 Orang (3 Menu):** Rp 2.100.000/bulan.<br>• **Paket 4 Orang (4 Menu Favorit):** Rp 2.500.000/bulan.<br>• **Add-on Opsional:** Ekstra Nasi, Ekstra Lauk, Porsi Balita Non-Pedas.<br>• Rincian bonus wadah stainless food grade 304 & deposit wadah Rp 150.000 (dikembalikan 100% saat berhenti & wadah lengkap).<br>• **Kalkulator Hemat Interaktif:** Bandingkan biaya belanja + masak sendiri vs langganan Elisabeth's Kitchen. |
| 3 | **Kalender Menu Bulanan** | Tampilkan jadwal menu aktual | • **Kalender full 1 bulan** (tanggal 1–30/31), bukan grid 20 hari.<br>• **Hari libur default: Sabtu & Minggu** (ditandai abu-abu/coret), ditambah dukungan **libur custom** (hari libur nasional / kendala operasional dapur yang diatur Owner/Admin).<br>• Setiap hari aktif menampilkan: menu utama + lauk + sayur + sup.<br>• Indikator ramah anak/balita (Non-Pedas) per hari & garansi ganti menu.<br>• **Publik hanya melihat bulan berjalan** (bulan depan tersembunyi sampai Admin/Owner mengaktifkan toggle publish). |
| 4 | **Cerita & Filosofi** | Bangun kepercayaan | • Cerita di balik dapur subuh Elisabeth's Kitchen.<br>• Proses masak subuh → kontrol kualitas → packing → antar pagi.<br>• Kenapa rantang stainless 304, bukan styrofoam.<br>• Kenapa tanpa MSG & penyedap buatan.<br>• **Area layanan: Jakarta & Tangerang** (lihat daftar lengkap di **Section 8**). |
| 5 | **Testimoni** | Social proof terverifikasi | • **Sumber:** Review dari aplikasi yang di-ACC Admin.<br>• **Format privasi aman:** Foto profil, nama disensor otomatis (`Ibu S***h A.`), *"Berlangganan sejak [Bulan Tahun]"*, rating bintang, teks review, nama menu, dan tanggal.<br>• Auto-update saat Admin menyetujui review baru. |
| 6 | **FAQ** | Jawab pertanyaan umum | • Cara daftar & coba Paket Trial (via WA).<br>• Aturan ganti menu, non-pedas balita, dan pantangan alergi.<br>• Aturan cuti/libur makan (H-1 sebelum 20.00 WIB) & masa berlaku kuota.<br>• Aturan deposit wadah Rp 150.000 & pengembaliannya.<br>• Area layanan (Jakarta & Tangerang) dan pengiriman ke apartemen/kantor. |
| 7 | **Form Inquiry (Auto WA)** | Konversi pengunjung → chat WA | • **Wajib isi:** Nama, No. HP, Wilayah & Daerah (Cascading Dropdown Jakarta/Tangerang → Kecamatan/Area).<br>• **Opsional:** Paket yang diminati (termasuk Trial/Personal), Tipe Lokasi (Rumah/Apartemen), Jumlah orang, Pesan/pertanyaan.<br>• Tombol kirim → **otomatis buka WhatsApp** dengan pesan terformat rapi (field opsional kosong tidak ditampilkan).<br>• Tanpa penyimpanan data pribadi di website publik. |
| 8 | **Footer & Halaman Legal** | Kepatuhan Play Store & UU PDP | • Link ke `privacy.html` (Kebijakan Privasi) & `terms.html` (Syarat & Ketentuan).<br>• Alamat operasional dapur, jam layanan CS, dan informasi hak cipta. |

### Format Testimoni di Website (Privasi Aman)

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  [Foto Profil]   Ibu S***h A.                   │
│                  Berlangganan sejak Maret 2025  │
│                  ★★★★★                          │
│                                                 │
│  "Ayam Goreng Lengkuas-nya selalu juara!        │
│   Anak saya yang biasanya susah makan jadi      │
│   lahap. Porsi pas, bumbu meresap."             │
│                                                 │
│  Menu: Ayam Goreng Lengkuas + Sayur Asem        │
│        + Sup Jagung Manis                       │
│  Tanggal: 28 September 2026                     │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Aturan Sensor Nama (Konsisten & Otomatis):**
- Nama depan: 1 huruf pertama + `***` + 1 huruf terakhir (contoh: `Sarah` → `S***h`).
- Nama belakang: 1 huruf pertama + titik (contoh: `Amelia` → `A.`).
- Gelar/sapaan tetap ditampilkan (`Ibu`, `Bapak`, `Mbak`).
- Contoh lengkap: `"Ibu Sarah Amelia"` → **`"Ibu S***h A."`**
- **Data yang dilarang tampil di website:** Nomor telepon, alamat lengkap, nomor unit/apartemen, zona pengiriman, dan data pembayaran.

### Format Auto WhatsApp dari Form Inquiry

```text
INQUIRY PELANGGAN BARU
━━━━━━━━━━━━━━━━━━━━━━━━

Nama     : [isian nama]            ← WAJIB
No. HP   : [isian no hp]           ← WAJIB
Wilayah  : [Kota — Kecamatan/Area] ← WAJIB
Lokasi   : [Rumah / Apartemen]     ← opsional
Paket    : [pilihan paket/trial]   ← opsional
Jumlah   : [jumlah orang]          ← opsional

Pesan:                              ← opsional
[isian pesan/pertanyaan]

━━━━━━━━━━━━━━━━━━━━━━━━
Dikirim dari website elisabethskitchen.com
```

---

## 4. Sitemap: Pilar 2 — Aplikasi (5 Peran Operasional)

**Mekanisme Akses:** Setiap pengguna login via `login.html` (No. HP + OTP WhatsApp untuk Pelanggan; Email/Username + Password + 2FA opsional untuk Internal). Peran ditentukan secara ketat di server (*Server-Side RBAC*).

### 4A. Mode Pelanggan (App Publik — Google Play Store)

| No | Halaman | Fungsi | Fitur Kunci |
|:---|:---|:---|:---|
| 1 | **Dashboard Pelanggan** | Ringkasan akun & aksi cepat | • Kuota makan tersisa (misal: `14/20 hari`) + **tanggal batas berlaku kuota** (maks 45 hari kalender sejak mulai siklus).<br>• Status pengiriman hari ini (dimasak / dalam perjalanan / tiba).<br>• Status wadah rantang yang sedang di rumah pelanggan.<br>• Quick action: Cuti, Chat CS, Invoice, Ajak Teman.<br>• **Banner Pengingat:** *"Sudah review makanan hari ini?"* (muncul +6 jam pasca-antar). |
| 2 | **Review Makanan Harian** | Umpan balik terstruktur | • Muncul otomatis **6 jam setelah POD tiba** (bisa juga diakses manual kapan saja).<br>• Rating bintang (1–5) + Tag Positif (4–5★) / Tag Masalah (1–3★) + Komentar bebas.<br>• Badge *"Sudah Review"* & riwayat review sebelumnya. |
| 3 | **Chat Admin CS** | Komunikasi terstruktur | • Pilih 3 konteks awal: **Pertanyaan**, **Keluhan (Prioritas)**, atau **Pengaturan Layanan**.<br>• Terhubung ke 4 Admin CS (via sistem *Claim*).<br>• Khusus untuk **cuti darurat setelah jam 20.00 WIB**, keluhan rasa/pengiriman, atau bantuan pelanggan senior.<br>• Riwayat percakapan tersimpan rapi. |
| 4 | **Pin Alamat (Rumah & Apartemen)** | Lokasi pengantaran presisi | • Pilihan tipe alamat: **Rumah Tapak** vs **Apartemen / Perkantoran**.<br>• Untuk Apartemen/Kantor: kolom **Nama Gedung/Tower, Lantai, Nomor Unit, dan Instruksi Titip** (Lobby / Resepsionis / Security / Drop-box).<br>• Peta interaktif Google Maps dengan validasi zona Jakarta & Tangerang.<br>• Catatan pagar & histori perubahan pin. |
| 5 | **Kalender & Saklar Cuti** | Kelola jadwal makan & cuti | • **2 Opsi Tampilan (Toggle View):**<br>&nbsp;&nbsp;1. *Kalender Compact (HP):* Grid tanggal bulanan ringkas + kartu **Menu Hari Ini & Besok wajib tampil lengkap** di bawahnya; klik tanggal lain untuk lihat detail.<br>&nbsp;&nbsp;2. *Kalender Menu Lengkap:* Kartu menu penuh 1 bulan.<br>• Hari libur default **Sabtu & Minggu** + penandaan khusus jika ada **Libur Nasional / Libur Dapur** yang diatur Owner.<br>• **Alur Cuti Cerdas (Anti-Bottleneck):**<br>&nbsp;&nbsp;- **Cuti Reguler (H-1 sebelum 20.00 WIB):** **Self-Service Auto-Approve!** Pelanggan pilih tanggal → konfirmasi 1-klik → sistem otomatis mencoret tanggal, mengundur kuota (+1 hari dalam batas masa berlaku), dan mengirim notifikasi bukti cuti tanpa perlu menunggu balasan Admin.<br>&nbsp;&nbsp;- **Cuti Darurat (Lewat 20.00 WIB / Hari-H):** Otomatis diarahkan ke **Chat Admin CS** dengan tiket berformat khusus untuk verifikasi manual apakah dapur masih bisa menahan paket. |
| 6 | **Preferensi & Alergi** | Atur pantangan & selera | • Form Tag Checklist Mandiri (Tingkat pedas, sambal pisah, pantangan protein, medis/GERD, alergi khusus, catatan bebas).<br>• **Dual Input Support:** Bisa diisi mandiri di app, atau dibantu diisikan oleh Admin CS (untuk pelanggan senior/orang tua). |
| 7 | **Invoice & Pembayaran** | Tagihan & perpanjangan otomatis | • Rincian tagihan langganan aktif, deposit wadah, dan riwayat pembayaran.<br>• **Integrasi Payment Gateway (QRIS & Virtual Account):** Pembayaran terverifikasi otomatis (*auto-reconcile*) sehingga kuota langsung aktif tanpa tunggu konfirmasi manual.<br>• Fallback unggah bukti transfer manual jika dibutuhkan. |
| 8 | **Lacak Pengiriman** | Pantau kurir real-time | • Posisi kurir di peta (update tiap 15–30 detik saat kurir aktif di rute).<br>• ETA estimasi tiba, info nama kurir, dan jumlah paket yang dibawa.<br>• Galeri **Foto POD ber-watermark** langsung tampil saat paket tiba. |
| 9 | **Referral & Pengaturan Akun** | Loyalitas & kepatuhan UU PDP | • **Kode Referral Pribadi:** Bagikan kode ke teman via WA untuk dapat voucher diskon otomatis saat teman berlangganan.<br>• Pengaturan notifikasi, tombol `[Bersihkan Cache Media]`, link Kebijakan Privasi & S&K.<br>• Fitur **Hapus Akun & Export Data Pribadi** (wajib Google Play Store & UU PDP). |

---

### 4B. Mode Kurir (APK Operasional Internal)

| No | Halaman | Fungsi | Fitur Kunci |
|:---|:---|:---|:---|
| 1 | **Dashboard Kurir** | Ringkasan shift harian | • **Metrik Ganda:** Total Stop/Rumah vs Total Paket Fisik (contoh: *42 Stop / 48 Paket*).<br>• Breakdown tipe lokasi (Rumah vs Apartemen) dan jenis wadah (Rantang Susun vs Thinwall).<br>• Indikator status **Serah Terima Dapur**, GPS Lock, baterai, dan **Antrean Offline Sync** (jika sempat masuk area tanpa sinyal).<br>• Tombol darurat **Lapor Kendala / Minta Rescue Kurir**. |
| 2 | **Mode Marathon (Rute Cerdas)** | Navigasi Google Maps berantai | • Urutan geografis murni (tetangga/satu cluster berurutan, multi-drop di 1 titik parkir).<br>• Badge mencolok untuk multi-paket (`[2 PAKET]`) dan badge tipe lokasi (`[APARTEMEN - LOBBY]`).<br>• **1-Klik Deep Link Google Maps** per batch 10 titik (gratis, navigasi suara native) + tombol *Single-Stop* jika ada rute darurat. |
| 3 | **Detail Antar & POD Live Camera** | Eksekusi pengantaran anti-fraud | • **Handling Wadah Fleksibel:** Sekali pakai (1 foto wajib) vs Rantang Susun (2 foto wajib: paket baru + rantang semalam yang ditarik).<br>• **Anti-Fraud POD:** **Kamera Live-Only** (blokir upload dari galeri), **Geofencing** (peringatan/kunci jika jarak > 100m dari pin alamat), dan **Deteksi Mock Location / Fake GPS**.<br>• **Offline Queue:** Jika di basement apartemen tanpa sinyal, foto POD + koordinat tersimpan terenkripsi di perangkat dan otomatis terunggah saat sinyal kembali.<br>• **Kompresi Otomatis Client-Side:** Foto dikompresi ke WebP/JPEG (max 800px, ~80–120 KB) sebelum upload.<br>• **Revisi Pin Pagar** & **Chat Admin/Dapur** langsung dari kartu stop. |
| 4 | **Rekap Wadah ke Dapur** | Serah terima akhir shift | • Checklist jumlah rantang kosong yang ditarik hari ini vs target tarikan.<br>• Catatan khusus jika pelanggan lupa menaruh rantang (otomatis menambah catatan *Rantang Ledger* pelanggan).<br>• Konfirmasi serah terima ke **Tim Dapur & Packing** (scan QR/PIN konfirmasi dapur). |

---

### 4C. Mode Dapur & Packing (Web / Tablet Dapur — BARU)

> [!IMPORTANT]
> **Dapur & Packing = Tulang Punggung Produksi Subuh (02.00–07.00 WIB).** Memisahkan tugas operasional produksi dari Owner agar 2.000+ porsi/hari dapat dimasak, dipacking, dan diserahkan ke 42 kurir tanpa bottleneck.

| No | Halaman | Fungsi | Fitur Kunci |
|:---|:---|:---|:---|
| 1 | **Kitchen Manifest Harian** | Rekap agregat masakan subuh | • Terkunci otomatis pada jam cutoff produksi (default **21.00 WIB** H-1).<br>• Rekap total porsi hari ini: Reguler, Non-Pedas Balita, Pengganti Sapi, Pengganti Seafood, Ramah GERD, Ekstra Nasi/Lauk, dan total cup Sambal Terpisah.<br>• Panel **Feedback Perbaikan Harian** dari review yang di-SKIP admin (misal: *"Kemarin 18 laporan terlalu pedas"* agar koki langsung menyesuaikan bumbu). |
| 2 | **Cetak Label Barcode 80mm** | Cetak stiker paket per klaster | • Generate & cetak massal stiker thermal 80mm per klaster kurir (urut sesuai nomor stop kurir!).<br>• Isi stiker: QR/Barcode ID, Nomor Stop, Nama Pelanggan, Kode Klaster, Jumlah Paket (`1/2`, `2/2`), Tag Preferensi mencolok (`NON-PEDAS`, `NO SAPI`, `SAMBAL PISAH`), dan Tipe Lokasi (`APT/RUMAH`). |
| 3 | **Serah Terima ke 42 Kurir** | Validasi muatan keluar | • Daftar 42 kurir beserta jumlah paket fisik & jenis wadah masing-masing.<br>• Checklist / Scan serah terima saat kurir mengambil paket di dapur (mencegah paket tertinggal atau tertukar klaster).<br>• Status real-time: *Packing → Siap Ambil → Sudah Dibawa Kurir*. |
| 4 | **Terima & Audit Rantang Kembali** | Pencatatan wadah masuk | • Verifikasi serah terima rantang kotor dari kurir di akhir shift.<br>• Input jumlah rantang diterima, rantang rusak/penyok, dan sinkronisasi otomatis ke *Rantang Ledger* untuk laporan Owner. |

---

### 4D. Mode Admin — Pekerja CS (Web / PWA)

> [!IMPORTANT]
> **Admin = Pekerja CS.** Fokus 100% pelayanan pelanggan & monitoring kurir. Tidak memiliki akses ke omset, laporan keuangan, export database, maupun nomor HP mentah pelanggan.

| No | Halaman | Fungsi | Fitur Kunci |
|:---|:---|:---|:---|
| 1 | **Dashboard Tugas Harian** | Ringkasan kerja CS | • Jumlah chat belum ditangani (prioritas keluhan merah di atas).<br>• Antrean tiket **Cuti Darurat (lewat 20.00 WIB)** & tiket **Pickup Rantang Terakhir**.<br>• Daftar pelanggan cuti hari ini & pelanggan yang jatuh tempo perpanjangan (H-7, H-3, H-1).<br>• Ringkasan review masuk hari ini (Bagus vs Perlu Perbaikan). |
| 2 | **Live Chat CS (3 Tab & WABA Masked)** | Layanan CS 4 Admin | • **Tab 1 — Pelanggan** (filter: Pertanyaan / Keluhan / Layanan & Cuti Darurat).<br>• **Tab 2 — Pengguna Baru** (inquiry masuk dari Website WA).<br>• **Tab 3 — Kurir** (kendala lapangan, pagar digembok, minta rescue).<br>• **Sistem Claim & Handover (4 Admin):** Mencegah balap balas.<br>• **WABA Masked Integration:** Admin membalas pesan WA langsung dari panel aplikasi **tanpa melihat nomor HP asli pelanggan**. |
| 3 | **Kelola & Onboarding Customer** | Pendaftaran & pelayanan harian | • **Onboarding Pelanggan Baru:** Form input pelanggan baru (dari inquiry WA), pilih paket/trial, set tanggal mulai, dan tombol **Kirim Akses Login / OTP WA** otomatis.<br>• **Assisted Entry Preferensi:** Centang preferensi & alergi atas nama pelanggan senior.<br>• Konfirmasi revisi pin alamat dari kurir & kelola status apartemen/pagar.<br>• Cek status *Rantang Ledger* (peringatkan pelanggan jika menunggak wadah ≥ 2 hari).<br>• Catatan internal per customer (**nomor HP disamarkan**: `0812-****-7890`). |
| 4 | **Kelola Kalender Menu & Libur** | Atur menu bulanan & hari libur | • Edit menu harian (utama, lauk, sayur, sup, penanda non-pedas) & duplikasi template bulan lalu.<br>• **Manajemen Hari Libur Fleksibel:** Default otomatis **Sabtu & Minggu**, plus fitur **Tambah/Buka Hari Libur Custom** (misal: libur nasional, cuti bersama, atau kendala dapur tertentu) yang langsung otomatis menggeser jadwal kuota pelanggan aktif & mengirim pengumuman.<br>• Toggle **"Publish Bulan Depan"** untuk menampilkan jadwal bulan depan di Website & App. |
| 5 | **Kelola Review Pelanggan** | Moderasi testimoni & perbaikan | • Filter: Semua / Bagus (4–5★) / Perlu Perbaikan (1–3★).<br>• **ACC** → otomatis tayang di Testimoni Website dengan nama tersensor (tersedia *preview*).<br>• **SKIP** → otomatis masuk ke **Pipeline Perbaikan Dapur** (muncul di Kitchen Manifest). |
| 6 | **Cek Report Kurir** | Pantau pengiriman live | • Tabel progress antar per kurir (stop selesai, paket terkirim, status offline/online).<br>• Inspeksi foto POD ber-watermark & verifikasi jarak geofencing.<br>• Koordinasi **Rescue/Transfer Stop** jika ada kurir mogok/sakit. |
| 7 | **Voucher & Promo** | Kelola diskon & referral | • Buat voucher diskon khusus, loyalty reward, atau voucher kompensasi keluhan (dengan batas nominal yang diatur Owner).<br>• Pantau status klaim voucher referral. |

---

### 4E. Mode Owner — Pemilik (Web / PWA — Akses Penuh)

| No | Halaman | Fungsi | Fitur Kunci |
|:---|:---|:---|:---|
| 1 | **Dashboard Bisnis & Omset** | Analitik eksekutif | • Omset harian, mingguan, bulanan & perbandingan *month-over-month*.<br>• Grafik pelanggan aktif, konversi *Trial → Bulanan*, retensi, dan *churn rate*.<br>• Revenue & kepadatan pelanggan per zona (Jakarta & Tangerang). |
| 2 | **Inherit Admin & Dapur** | Kontrol penuh operasional | • Akses penuh ke seluruh fitur Mode Admin CS dan Mode Dapur & Packing. |
| 3 | **Data Lengkap Pelanggan** | Master database (Owner Only) | • Akses penuh nama, nomor telepon asli, alamat lengkap, *lifetime value (LTV)*, riwayat komplain, dan export Excel/CSV (tercatat di Audit Log). |
| 4 | **Laporan Keuangan & Rekonsiliasi** | Finansial & arus kas | • Rekap pembayaran otomatis Payment Gateway (QRIS/VA) vs transfer manual.<br>• Piutang / tagihan jatuh tempo & proyeksi pendapatan bulan depan.<br>• Buku besar **Deposit Wadah** (masuk, tertahan, dan pengembalian/refund). |
| 5 | **Manajemen Staff, Dapur & Kurir** | Kelola SDM & dispatcher | • Kelola akun Admin CS, Tim Dapur, dan 42 Kurir (aktifkan/nonaktifkan akses secara instan).<br>• KPI performa kurir (ketepatan waktu < 11.30 WIB, akurasi geofencing, rating) & performa respon Admin CS.<br>• **Dispatcher & Rescue:** Assign/reassign klaster kurir & transfer stop darurat + Broadcast darurat ke seluruh kurir. |
| 6 | **Audit Rantang & Refund Deposit** | Kontrol aset wadah | • Rekap rantang beredar di pelanggan, rantang kembali, dan tren kehilangan wadah.<br>• Daftar pelanggan berhenti langganan → buat tiket **Pickup Rantang Terakhir (H+1)** → setujui **Refund Deposit Rp 150.000** setelah wadah diterima dapur. |
| 7 | **Audit Log Keamanan** | Transparansi & anti-fraud internal | • Rekam jejak permanen (*immutable log*) setiap aksi sensitif: perubahan kuota makan, penerbitan voucher, edit data pelanggan, ACC cuti darurat, perubahan harga, dan export data (siapa, kapan, nilai lama → nilai baru). |
| 8 | **Pengaturan Sistem** | Konfigurasi pusat | • Harga paket (Trial, Personal, 2–4 Orang, Add-on) & nominal deposit.<br>• **Kalender Menu Bulanan & Hari Libur Default (Sabtu & Minggu)** + override libur nasional/kendala operasional.<br>• Jam cutoff cuti (20.00 WIB), cutoff Kitchen Manifest/order (21.00 WIB), batas masa berlaku kuota (45 hari), batas tunggakan rantang, radius geofencing kurir (100m), dan template pesan WA otomatis. |

---

## 5. Matriks Peran & Hak Akses Aplikasi (RBAC)

> [!NOTE]
> Seluruh hak akses divalidasi di **backend/server (Server-Side RBAC)**, bukan sekadar menyembunyikan tombol di tampilan frontend.

| Fitur / Modul | Pelanggan | Kurir | Dapur / Packing | Admin CS | Owner |
|:---|:---:|:---:|:---:|:---:|:---:|
| **— PELANGGAN —** | | | | | |
| Dashboard, Kalender & Cuti Reguler | Full (Milik Sendiri) | - | - | Baca | Full |
| Cuti Darurat (Lewat 20.00 WIB) | Ajukan | - | - | ACC / Tolak | Full |
| Review Makanan Harian | Submit | - | Baca Rekap | Moderasi (ACC/SKIP) | Full |
| Pin Alamat (Rumah/Apartemen) | Baca & Edit | Baca & Revisi | - | Konfirmasi | Full |
| Preferensi & Alergi | Baca & Edit | - | Baca Agregat | Bantu Isi (Assisted) | Full |
| Invoice & Payment (QRIS/VA) | Bayar & Baca | - | - | Baca Status | Full |
| Lacak Pengiriman & Foto POD | Baca | - | - | Baca | Baca |
| Referral & Hapus Akun (UU PDP) | Full (Milik Sendiri) | - | - | - | Baca |
| **— DAPUR & PACKING —** | | | | | |
| Kitchen Manifest Harian | - | - | Baca & Eksekusi | Baca | Full |
| Cetak Label Barcode 80mm | - | - | Eksekusi | - | Full |
| Serah Terima Paket & Rantang | - | Konfirmasi | Eksekusi | - | Full |
| **— KURIR —** | | | | | |
| Dashboard, Marathon & POD Live | - | Eksekusi | - | Inspeksi | Full |
| Rekap Wadah Akhir Shift | - | Submit | Verifikasi | Baca | Full |
| **— ADMIN CS —** | | | | | |
| Live Chat CS (WABA Masked) | Chat | Chat | - | Full (No HP Masked) | Full |
| Onboarding & Kelola Customer | - | - | - | Edit (No HP Masked) | Full |
| Kelola Kalender Menu & Libur | - | - | Baca | Full | Full |
| Report Kurir & Rescue Stop | - | - | - | Pantau & Koordinasi | Full |
| Voucher & Promo | Pakai | - | - | Buat (Sesuai Limit) | Full |
| **— OWNER ONLY —** | | | | | |
| Dashboard Bisnis & Omset | - | - | - | TIDAK BISA | Full |
| Data Kontak Asli & Export CSV | - | - | - | TIDAK BISA | Full |
| Laporan Keuangan & Refund Deposit | - | - | - | TIDAK BISA | Full |
| Manajemen Staff, Kurir & Dapur | - | - | - | TIDAK BISA | Full |
| Audit Log Keamanan & Pengaturan | - | - | - | TIDAK BISA | Full |

---

## 6. Sistem Review Harian & Pipeline Perbaikan

### Alur Review (End-to-End)

```
Pelanggan terima makanan (POD tercatat)
         │
    [6 JAM KEMUDIAN — Push/WA Reminder]
         │
         ▼
┌─────────────────────────┐
│  REVIEW MAKANAN HARIAN  │
│  ★★★★★ Rating 1–5       │
│  + Tag Positif (4–5★)   │
│  + Tag Masalah (1–3★)   │
│  + Komentar (opsional)  │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  INBOX ADMIN            │
│  (Kelola Review)        │
├─────────┬───────────────┤
│  ★4–5   │    ★1–3       │
│  BAGUS  │    KURANG     │
│  [ACC]  │    [SKIP]     │
│    │    │      │        │
│    ▼    │      ▼        │
│ Tampil  │  Masuk ke     │
│ di Web  │  Kitchen      │
│ (Sensor │  Manifest &   │
│  Nama)  │  Pipeline QC  │
└─────────┴───────────────┘
```

### Tag Positif (Rating 4–5 Bintang)

| Kode | Tag Positif | Kategori |
|:---|:---|:---|
| POS-01 | Masakan enak | Rasa |
| POS-02 | Rasa pas / pas di lidah | Rasa |
| POS-03 | Bumbu meresap | Rasa |
| POS-04 | Porsi pas | Porsi |
| POS-05 | Porsi banyak / murah hati | Porsi |
| POS-06 | Nyaman di perut | Kondisi |
| POS-07 | Makanan masih hangat | Kondisi |
| POS-08 | Anak suka / balita lahap | Kondisi |
| POS-09 | Pengiriman tepat waktu | Pengiriman |
| POS-10 | Wadah bersih & rapi | Pengiriman |

### Tag Masalah (Rating 1–3 Bintang)

| Kategori | Kode | Masalah | Contoh Kasus |
|:---|:---|:---|:---|
| **Rasa** | R-01 | Terlalu asin | Sup atau sayur keasinan |
| **Rasa** | R-02 | Kurang asin / hambar | Lauk terasa tawar |
| **Rasa** | R-03 | Terlalu pedas | Sambal/lauk terlalu pedas untuk dewasa |
| **Rasa** | R-04 | Kurang bumbu | Masakan kurang berasa |
| **Rasa** | R-05 | Bau amis | Ikan/seafood kurang segar |
| **Rasa** | R-06 | Terlalu manis | Sayur/lauk kemanis-manisan |
| **Rasa** | R-07 | Rasa tidak seperti biasa | Menu sama tapi rasa berbeda |
| **Porsi** | P-01 | Porsi nasi kurang | Nasi terlalu sedikit |
| **Porsi** | P-02 | Porsi lauk kurang | Potongan ayam/daging kecil |
| **Porsi** | P-03 | Porsi sayur kurang | Sayur terlalu sedikit |
| **Porsi** | P-04 | Porsi sup kurang | Sup kurang isi/kuah sedikit |
| **Kondisi** | K-01 | Makanan dingin | Nasi/lauk sudah dingin saat tiba |
| **Kondisi** | K-02 | Nasi terlalu lembek | Nasi kelembekan/berair |
| **Kondisi** | K-03 | Nasi terlalu keras | Nasi keras/kurang matang |
| **Kondisi** | K-04 | Lauk terlalu kering | Ayam/daging overcooked |
| **Kondisi** | K-05 | Lauk terlalu berminyak | Gorengan terlalu berminyak |
| **Kondisi** | K-06 | Sayur terlalu matang | Sayur layu/overcooked |
| **Kondisi** | K-07 | Makanan tercampur/tumpah | Wadah bocor/berantakan |
| **Pengiriman** | D-01 | Datang terlambat | Lewat dari jam 11.30 WIB |
| **Pengiriman** | D-02 | Wadah kotor / penyok | Rantang/wadah tidak bersih |
| **Pengiriman** | D-03 | Menu tertukar | Dapat menu orang lain |
| **Pengiriman** | D-04 | Menu tidak sesuai kalender | Berbeda dari jadwal |
| **Pengiriman** | D-05 | Rantang semalam belum diambil | Kurir lupa menarik wadah |

---

## 7. Sistem Preferensi Makanan, Alergi (Dual Input) & Siklus Rantang

### A. Dual Input Preferensi Makanan
Untuk melayani pelanggan muda (*tech-savvy*) sekaligus pelanggan orang tua/lansia yang nyaman via telepon/WA:
1. **Pelanggan Mandiri:** Mengisi langsung di halaman `preferensi.html`.
2. **Assisted Entry (Admin CS):** Admin mencentangkan form yang sama persis di profil customer saat menerima permintaan via chat/telepon.

```
┌─────────────────────────────────────────────────────────────┐
│  FORM PREFERENSI MAKANAN & ALERGI (Pelanggan / Admin)       │
├─────────────────────────────────────────────────────────────┤
│  1. TINGKAT PEDAS:                                          │
│  ( ) Normal    (*) Non-Pedas Balita    ( ) Pedas Ekstra     │
│  [✓] Sambal Selalu Dipisah                                  │
│                                                             │
│  2. PANTANGAN PROTEIN (Bisa Pilih > 1):                     │
│  [✓] Tidak Makan Sapi        [ ] Tidak Makan Seafood/Ikan   │
│  [ ] Tidak Makan Jeroan      [ ] Hanya Ayam & Telur         │
│                                                             │
│  3. KESEHATAN & MEDIS:                                      │
│  [✓] Ramah GERD / Rendah Asam  [ ] Rendah Garam (Hipertensi)│
│  [ ] Rendah Gula (Diabetes)    [ ] Tekstur Lembut (Lansia)  │
│                                                             │
│  4. ALERGI KHUSUS:                                          │
│  [✓] Alergi Seafood / Udang    [ ] Alergi Kacang Tanah      │
│  [ ] Alergi Telur              [ ] Alergi Susu / Dairy      │
│                                                             │
│  5. CATATAN KHUSUS (Opsional):                              │
│  [Anak balita alergi udang, mohon kuah sup tanpa kaldu ebi] │
└─────────────────────────────────────────────────────────────┘
```

**Aturan Substitusi Standar Dapur:**
- **Pantang Daging Sapi:** Otomatis diganti olahan **Ayam Goreng / Telur Balado**.
- **Pantang Ikan / Seafood:** Otomatis diganti olahan **Ayam / Tahu Tempe Bacem**.
- **Non-Pedas Balita:** Versi kaldu bening tanpa cabai.
- **Sambal Terpisah:** Dikemas dalam cup 25ml terpisah di luar rantang.

### B. Siklus Hidup Rantang & Refund Deposit (Rantang Ledger)
1. **Pelacakan Wadah per Pelanggan:** Setiap pelanggan memiliki saldo rantang beredar (`rantangOutstanding`). Normalnya `1` (atau sesuai jumlah paket).
2. **Aturan Tunggakan Wadah:** Jika pelanggan lupa menaruh rantang di pagar sehingga `rantangOutstanding ≥ 2`, sistem otomatis memberi notifikasi pengingat ke pelanggan & Admin CS. Jika mencapai batas maksimal (default `≥ 3`), pengiriman berikutnya otomatis dialihkan sementara ke wadah *thinwall* sekali pakai sampai rantang dikembalikan.
3. **Berhenti Langganan & Refund Deposit (Rp 150.000):**
   - Pada hari terakhir langganan (jika tidak perpanjang), sistem otomatis menjadwalkan tiket **Pickup Rantang Terakhir (H+1)** di rute kurir klaster terkait.
   - Setelah kurir mengunggah Foto Pickup Rantang Terakhir dan **Tim Dapur** mengonfirmasi kondisi wadah lengkap, Owner menerima antrean **Refund Deposit Rp 150.000** untuk ditransfer kembali ke pelanggan.

---

## 8. Area Layanan & Zona Pengiriman

> [!IMPORTANT]
> Elisabeth's Kitchen melayani khusus area **Jakarta** dan **Tangerang** (mendukung **Rumah Tapak** maupun **Apartemen / Gedung Perkantoran**).

### Jakarta (5 Kota Administrasi)

| Wilayah / Kota | Turunan Daerah (Kecamatan & Kawasan Populer) |
|:---|:---|
| **Jakarta Utara** | **Pantai Indah Kapuk 1 (PIK 1 / Golf Island / Ebony Island)**, Kelapa Gading, Sunter, Pluit, Penjaringan, Muara Karang, Tanjung Priok, Koja, Pademangan, Ancol |
| **Jakarta Barat** | Puri Indah, Kembangan, Kebon Jeruk, Meruya, Grogol Petamburan, Tanjung Duren, Tomang, Cengkareng, Kalideres, Green Garden, Taman Palem, Daan Mogot |
| **Jakarta Timur** | Cakung, Rawamangun, Pulomas, Pulo Gadung, Duren Sawit, Pondok Kelapa, Cipinang, Jatinegara, Matraman, Kramat Jati, Klender |
| **Jakarta Pusat** | Menteng, Cikini, Gambir, Tanah Abang, Thamrin, Senen, Kemayoran, Sawah Besar, Cempaka Putih, Johar Baru |
| **Jakarta Selatan** | Kebayoran Baru, Senopati, Dharmawangsa, Gandaria, Pondok Indah, Cilandak, Kemang, Tebet, Kuningan, Setiabudi, Pancoran, Pasar Minggu, Jagakarsa |

### Tangerang (3 Wilayah Otonom / Kabupaten)

| Wilayah / Area | Turunan Daerah (Kecamatan & Kawasan Populer) |
|:---|:---|
| **Tangerang Kota** | Tangerang City, Karawaci, Modernland, Cipondoh, Banjar Wijaya, Poris, Batuceper, Ciledug, Larangan, Karangtengah, Neglasari, Jatiuwung |
| **Tangerang Selatan (Tangsel)** | BSD City, Serpong, Serpong Utara, Alam Sutera, Bintaro Jaya (Sektor 1–9), Pondok Aren, Ciputat, Ciputat Timur, Pamulang, Setu |
| **Kabupaten Tangerang** | **Pantai Indah Kapuk 2 (PIK 2 / Kosambi / Teluknaga / Pasir Putih)**, Gading Serpong, Kelapa Dua, Lippo Karawaci Barat, Curug, Legok, Cisauk, Pagedangan, Cikupa (Citra Raya), Pasar Kemis, Suvarna Sutera |

### Mekanisme Form Alamat (Cascading Select + Tipe Lokasi)
1. **Dropdown 1 (Wilayah Utama):** 5 Kota Jakarta + 3 Wilayah Tangerang.
2. **Dropdown 2 (Kecamatan / Kawasan):** Dinamis sesuai Dropdown 1.
3. **Pilihan Tipe Lokasi:**
   - **Rumah Tapak:** Nama jalan, nomor rumah, cluster/kompleks, catatan pagar.
   - **Apartemen / Kantor:** Nama gedung/apartemen, Tower, Lantai, Unit, instruksi titip (Lobby / Security / Resepsionis / Drop-box).

---

## 9. Protokol Bukti Foto POD, Anti-Fraud & Navigasi Google Maps

### A. Standar Wadah & Multi-Paket

| Jenis Wadah | Alur Kurir di Lapangan | Foto Wajib | Status |
|:---|:---|:---|:---:|
| **Sekali Pakai (Trial / Thinwall)** | Serahkan makanan ke pagar / lobby. Tidak perlu tarik wadah. | **Foto 1:** Paket tiba (watermark lengkap). | `TERKIRIM` |
| **Rantang Susun (Langganan)** | Antar makanan baru + wajib tarik rantang semalam. | **Foto 1:** Seluruh paket baru tiba.<br>**Foto 2 (WAJIB):** Rantang semalam yang ditarik. | `TERKIRIM & WADAH DITARIK` |

- **Aturan Multi-Paket (>1 Paket/Rumah):** Muncul badge mencolok `[2 PAKET / 2 WADAH]`. Foto 1 wajib memuat seluruh paket dalam satu frame, dan penarikan rantang semalam harus sesuai jumlah paket hari sebelumnya.
- **Watermark Permanen Otomatis:** Tanggal & jam WIB (`DD Mmm YYYY, HH:MM:SS WIB`), koordinat GPS, alamat riil, jumlah paket, dan status penarikan wadah.

### B. Anti-Fraud, Offline Queue & Kompresi Foto
1. **Live-Only Camera:** Kamera dipicu langsung dari aplikasi (blokir pemilihan foto dari galeri HP).
2. **Geofencing & Anti-Fake GPS:** Validasi jarak kurir maksimal **100 meter** dari pin alamat pelanggan + deteksi *Mock Location* Android. Jika di luar radius (misal titip di pos satpam gerbang cluster), kurir wajib memilih alasan resmi dan tetap tercatat flag untuk inspeksi Admin.
3. **Offline Queue (Anti-Blank Spot):** Di basement apartemen atau cluster tanpa sinyal, foto POD dan timestamp tersimpan terenkripsi di IndexedDB/SQLite lokal lalu otomatis tersinkronisasi saat sinyal kembali.
4. **Kompresi & Retensi Storage:** Setiap foto dikompresi di sisi perangkat (*client-side*) menjadi WebP/JPEG maksimal lebar 800px (~80–120 KB) sebelum diunggah ke Object Storage (S3/Cloudflare R2). Foto lama di-archive/hapus otomatis setelah **60–90 hari** untuk menjaga biaya storage tetap efisien.

### C. Navigasi Google Maps & Optimasi Biaya API
1. **Mode Marathon Kurir (GRATIS — Deep Link):** Menggunakan URL deep link native Google Maps per batch 10 titik (`waypoints`), sehingga kurir mendapat navigasi suara *turn-by-turn* tanpa biaya Directions API per rute.
2. **Caching Geocoding (Hemat API):** Reverse-geocoding alamat hanya dipanggil **1 kali saat pelanggan menyimpan/mengubah pin alamat**, bukan setiap kali kurir mengambil foto POD (menghemat hingga 99% biaya Geocoding API).
3. **Throttled Live Tracking:** Posisi GPS kurir dikirim ke server setiap **15–30 detik** hanya selama shift aktif berlangsung, dan dihentikan otomatis saat seluruh stop selesai.

---

## 10. Sistem Live Chat Multi-Admin (4 Admin), WABA Masking & Notifikasi

### A. 3 Konteks Chat & Mekanisme 4 Admin (Claim & Handover)
1. Pelanggan memilih konteks sebelum mulai chat:
   - `[PERTANYAAN]` (Badge Biru): Menu, paket, invoice, estimasi kirim.
   - `[KELUHAN]` (Badge Merah — Prioritas Tinggi): Telat, rasa, wadah rusak, salah antar.
   - `[LAYANAN & CUTI DARURAT]` (Badge Hijau): Cuti lewat 20.00 WIB, ubah preferensi via CS, ganti alamat, perpanjangan.
2. **Claim & Handover:** Chat baru berstatus *Unassigned*. Admin pertama yang membuka/membalas otomatis mengunci chat (*"Ditangani oleh Admin Diana"*). Admin dapat melakukan *Handover* saat ganti shift atau eskalasi ke Owner.
3. **WABA Masking (Keamanan Database):** Seluruh komunikasi WhatsApp pelanggan melalui panel Admin dijembatani oleh **WhatsApp Business API (WABA)** di server. Admin melihat nama & ID pelanggan (`CUST-JKT-0842`) dengan nomor tersamar (`0812-****-7890`), sehingga kontak pelanggan aman dari kebocoran internal.

### B. Peta Notifikasi Otomatis (Event-Driven Push & WA)

| Pemicu (Trigger) | Waktu / Kondisi | Kanal | Isi Pesan Ringkas |
|:---|:---|:---|:---|
| **Pengingat Menu & Cuti** | H-1 pukul 18.00 WIB | Push / WA | *"Menu besok: [Menu]. Ingin cuti? Klik saklar cuti sebelum 20.00 WIB."* |
| **Konfirmasi Cuti Auto-Approve** | Instan saat cuti diajukan | Push / In-App | *"Cuti tanggal [X] berhasil dicatat. Kuota Anda otomatis diundur +1 hari."* |
| **Libur Nasional / Dapur** | Saat Owner set libur custom | Push / WA | *"Info libur dapur tanggal [X]. Kuota makan Anda tidak terpotong."* |
| **Kurir Berangkat** | Saat shift kurir dimulai | Push | *"Makanan Anda sedang diantar oleh [Nama Kurir]. Estimasi tiba [ETA]."* |
| **Paket Tiba (POD)** | Instan saat POD diunggah | Push / WA | *"Makanan telah tiba di pagar/lobby Anda. Lihat foto bukti di aplikasi."* |
| **Ajakan Review Harian** | +6 jam setelah POD tiba | Push | *"Bagaimana rasa masakan hari ini? Luangkan 10 detik untuk review."* |
| **Reminder Perpanjangan** | H-7, H-3, dan H-1 habis kuota | Push / WA | *"Sisa kuota [X] hari. Perpanjang mudah via QRIS/VA di aplikasi."* |
| **Tunggakan Rantang** | `rantangOutstanding ≥ 2` | Push / WA | *"Mohon bantuannya untuk menaruh rantang kosong di pagar besok pagi."* |

---

## 11. Arsitektur Data, Skema Storage (Prototipe → Produksi) & Keamanan UU PDP

### A. Jalur Evolusi Infrastruktur (2 Fase)

| Komponen | Fase 1: Prototipe / MVP Demo | Fase 2: Produksi Enterprise (2.000+ Rumah/Hari) |
|:---|:---|:---|
| **Database Utama** | `localStorage` + `IndexedDB` (simulasi lokal) | **PostgreSQL** (Supabase / Managed RDS) dengan koneksi pooling & indexing |
| **Realtime Chat & Tracking** | `storage` event (`catering_chat_ping`) | **WebSocket / Supabase Realtime / Redis PubSub** |
| **Penyimpanan Foto POD** | Blob/DataURL terkompresi (terbatas) | **Object Storage (Cloudflare R2 / AWS S3)** + CDN + Retensi 60–90 hari |
| **Otentikasi & RBAC** | Mock role router (`auth.js`) | **JWT + Refresh Token + OTP WhatsApp + Server-Side RBAC** |
| **Pembayaran** | Simulasi status invoice | **Payment Gateway (Midtrans / Xendit: QRIS & VA Auto-Reconcile)** |
| **Komunikasi WA** | `wa.me` deep link (Website) | **WhatsApp Business API (WABA)** resmi (Masked di Admin) |
| **Notifikasi** | In-app banner | **Firebase Cloud Messaging (FCM)** + WABA Template |

### B. Daftar Lengkap Entitas Data (12 Skema Inti)

| No | Entitas / Tabel (Prototipe Key) | Fungsi Utama |
|:---|:---|:---|
| 1 | `users_auth` (`ek_users_auth`) | Akun, role (`pelanggan`, `kurir`, `dapur`, `admin`, `owner`), status aktif, sesi login |
| 2 | `customers` (`catering_customers_db`) | Profil pelanggan, tipe lokasi (rumah/apt), koordinat pin, paket, preferensi & alergi, sisa kuota, batas berlaku kuota |
| 3 | `menu_calendar` (`catering_menu_calendar`) | Jadwal menu bulanan, status publish bulan depan, hari libur default (Sabtu–Minggu) & libur custom |
| 4 | `cuti_requests` (`ek_cuti_requests`) | Riwayat cuti auto-approve (H-1 < 20.00) & tiket cuti darurat (> 20.00) |
| 5 | `live_chats` (`catering_live_chats_db`) | Percakapan 3 tab, konteks, status *Claim* admin, histori handover |
| 6 | `pod_audits` (`catering_pod_audits`) | Bukti foto POD (URL storage), GPS, jarak geofencing, status tarik rantang, timestamp |
| 7 | `reviews` (`ek_reviews_db`) | Rating harian 1–5, tag positif/masalah, komentar, status moderasi (`PENDING`/`ACC`/`SKIP`) |
| 8 | `invoices_payments` (`ek_invoices_db`) | Tagihan paket/trial, status QRIS/VA, deposit wadah, riwayat pembayaran |
| 9 | `vouchers_referrals` (`ek_vouchers_db`) | Kode voucher, limit diskon, kode referral pelanggan & status klaim |
| 10 | `couriers_routes` (`ek_couriers_routes`) | Daftar 42 kurir, klaster zona, urutan stop marathon, log rescue/transfer stop |
| 11 | `rantang_ledger` (`ek_rantang_ledger`) | Mutasi rantang keluar/masuk per customer, saldo `rantangOutstanding`, status pickup terakhir & refund deposit |
| 12 | `audit_logs` (`ek_audit_logs`) | Log permanen aksi sensitif (actor, role, action, target_id, before, after, timestamp) |

### C. Contoh Skema `customers` (v2.0)

```json
{
  "id": "CUST-JKT-0842",
  "name": "Ibu Ratna Kumala",
  "phoneMasked": "0812-****-7890",
  "city": "Jakarta Selatan",
  "district": "Kemang",
  "locationType": "apartment",
  "addressDetail": "Apartemen Kemang Village, Tower Tiffany Lt. 12 Unit 12B — Titip Drop-box Lobby",
  "coordinates": { "lat": -6.261530, "lng": 106.812140 },
  "packageType": "Paket 4 Orang (4 Menu)",
  "packageCount": 2,
  "containerType": "rantang",
  "rantangOutstanding": 2,
  "preferences": {
    "spiceLevel": "non-pedas-balita",
    "sambalSeparated": true,
    "meatRestrictions": ["no-beef"],
    "healthDiet": ["gerd-friendly"],
    "allergies": ["seafood-shrimp"],
    "customNotes": "Anak balita alergi udang, mohon kuah sup tanpa kaldu ebi"
  },
  "quotaRemaining": 14,
  "quotaTotal": 20,
  "quotaExpiresAt": "2026-11-10",
  "referralCode": "RATNA-EK842",
  "status": "active"
}
```

### D. Kepatuhan Keamanan & UU Perlindungan Data Pribadi (UU PDP)
- **Enkripsi:** HTTPS/TLS 1.3 untuk seluruh trafik, enkripsi *at-rest* untuk database & data sensitif (nomor HP, alamat).
- **Data Minimization:** Admin CS hanya melihat nomor HP tersamar; website hanya menampilkan nama tersensor.
- **Hak Subjek Data (UU PDP & Play Store):** Pelanggan memiliki tombol mandiri untuk mengunduh ringkasan data pribadi dan mengajukan **Hapus Akun** (data transaksi keuangan dianonimkan sesuai kewajiban pajak, PII dihapus).

---

## 12. Perencanaan Aplikasi Mobile, Distribusi Play Store & Optimasi Zero-Lag

### A. Strategi Distribusi 2 Aplikasi (Anti-Reject Play Store)
1. **Elisabeth's Kitchen — App Pelanggan (Google Play Store Publik):**
   - Dibungkus dengan **Capacitor** → format `.aab` (*Android App Bundle*), ukuran target **3–5 MB**, target API Android 14/15 (API 34/35).
   - **Izin minimal:** Hanya notifikasi & lokasi *foreground* saat atur pin alamat (tanpa *Background Location*, sehingga lolos review Play Store dengan mulus).
   - Wajib menyertakan link `privacy.html` dan fitur *Account Deletion* di dalam aplikasi & Play Console.
2. **Elisabeth's Kitchen — Internal Ops:**
   - **App Kurir:** APK internal / Managed Google Play (memiliki izin Kamera Live, GPS *Foreground Service* saat shift aktif, dan penyimpanan offline).
   - **Dashboard Dapur, Admin CS & Owner:** Web App / PWA responsif (optimal di PC/Laptop CS & Tablet Dapur).

### B. Optimasi Zero-Lag (60 FPS di HP Entry-Level)
- **Offline-First Local Bundle:** Aset HTML, CSS, JS, dan ikon dibundel langsung di dalam aplikasi agar terbuka instan (0 detik).
- **Media WebP & Lazy Loading:** Semua gambar menu/banner memakai format WebP terkompresi + `loading="lazy"`.
- **Akselerasi GPU & Zero Click Delay:** `transform: translateZ(0)`, `touch-action: manipulation`, dan `-webkit-tap-highlight-color: transparent`.
- **Smart Media Cache Auto-Purge (Perbaikan dari v1.0):**
  - Aset statis aplikasi **TIDAK di-clear** saat tutup aplikasi (agar *offline-first* tetap instan).
  - Yang dibersihkan otomatis adalah **cache media remote** (foto POD & gambar menu) menggunakan batas **LRU maksimal 25 MB** serta *Version Cache Buster* saat update versi baru.
  - Tersedia tombol manual `[Bersihkan Cache Media]` di Pengaturan Akun.

---

## 13. Standar Engineering Profesional, Versioning & Release Management

Bagian ini menetapkan standar kerja developer profesional agar seluruh ekosistem Elisabeth's Kitchen terdokumentasi rapi, mudah dirawat, dan aman saat setiap kali melakukan *release*.

### A. Semantic Versioning (SemVer) & Android Build Number
Setiap rilis Website, Backend, dan Aplikasi wajib mengikuti format **`MAJOR.MINOR.PATCH`** (contoh: `v1.2.4`):
- **`MAJOR` (`2.0.0`):** Perubahan arsitektur besar atau *breaking change* (tidak kompatibel ke belakang).
- **`MINOR` (`1.3.0`):** Penambahan fitur baru yang kompatibel (misal: tambah fitur Paket Trial atau Referral).
- **`PATCH` (`1.2.1`):** Perbaikan bug, penyesuaian teks, atau patch keamanan.
- **Android Play Store:** Setiap rilis wajib menaikkan `versionCode` (bilangan bulat monoton: `1, 2, 3, ...`) bersamaan dengan `versionName` (`1.0.0`, `1.0.1`, dst.).

### B. Standar Dokumentasi Wajib per Release
Setiap rilis wajib disertai pembaruan dokumen berikut di folder `docs/`:
1. **`docs/CHANGELOG.md`** (format *Keep a Changelog*): Mencatat setiap perubahan berdasarkan kategori `Added`, `Changed`, `Fixed`, `Security`, dan `Deprecated`, lengkap dengan tanggal rilis dan nomor versi.
2. **`docs/RELEASE_NOTES.md`:** Ringkasan ramah-bisnis untuk Owner, Admin CS, dan catatan *"What's New"* di Google Play Store.
3. **`docs/API_SCHEMA.md`:** Dokumentasi struktur tabel, endpoint API, webhook Payment Gateway/WABA, dan kontrak data.
4. **`docs/RUNBOOK.md`:** Panduan penanganan insiden darurat (cara *rollback*, penanganan kurir offline, pemulihan backup database, dan kontak eskalasi).

### C. Git Workflow & Branching Strategy
- **`main`:** Kode produksi yang sedang live (dilindungi; tidak boleh *direct push*, hanya lewat Pull Request terverifikasi).
- **`staging`:** Lingkungan uji coba (UAT) identik dengan produksi sebelum rilis.
- **`develop`:** Integrasi fitur harian.
- **`feature/<nama-fitur>` & `hotfix/<nama-bug>`:** Cabang kerja terisolasi.
- **Conventional Commits:** Standar pesan commit yang rapi agar mudah dilacak dan di-generate otomatis menjadi changelog:
  - `feat(pelanggan): tambah saklar cuti auto-approve H-1`
  - `fix(kurir): perbaiki kompresi foto POD di perangkat low-RAM`
  - `docs(release): update changelog untuk v1.2.0`
  - `chore(deps): upgrade capacitor android ke v6`
- **Git Tagging:** Setiap rilis ke `main` wajib ditandai dengan *annotated tag* (contoh: `git tag -a v1.0.0 -m "Release v1.0.0"`).

### D. Multi-Environment & Manajemen Konfigurasi (`.env`)
- Pemisahan ketat antara **Development** (lokal), **Staging** (uji coba tim internal), dan **Production** (pelanggan riil) dengan database & API key terpisah.
- **Zero Hardcoded Secrets:** API key Google Maps, Payment Gateway, WABA, dan kunci database disimpan di *environment variables* / Secret Manager (`.env` wajib masuk `.gitignore`, hanya sediakan `.env.example`).

### E. Quality Assurance (QA), Automated Testing & Pre-Release Checklist
1. **Automated Testing:**
   - *Unit Test:* Logika krusial (perhitungan kuota & masa berlaku 45 hari, cutoff cuti 20.00 WIB, aturan libur Sabtu–Minggu + custom, sensor nama testimoni, dan kalkulasi harga paket).
   - *Integration & E2E Test:* Alur end-to-end (Inquiry WA → Onboarding Admin → Cuti → Kitchen Manifest → POD Kurir → Review → ACC ke Website).
2. **Pre-Release QA Checklist (Wajib Lulus Sebelum Rilis):**
   - [ ] Semua halaman bebas error console & broken link (`0 FAIL` di Desktop, Tablet, Mobile).
   - [ ] Uji coba di HP Android *entry-level* (RAM 3–4 GB) & simulasi jaringan lambat/offline (mode pesawat untuk POD Kurir).
   - [ ] Verifikasi RBAC (pastikan Admin CS tidak bisa mengakses URL omset Owner atau melihat nomor HP asli).
   - [ ] `CHANGELOG.md`, `versionName`, dan `versionCode` sudah diperbarui.

### F. CI/CD, Observability, Backup & Rollback
- **CI/CD Pipeline (GitHub Actions):** Otomatis menjalankan linter, unit test, build aset, dan build `.aab` signed setiap ada merge ke `staging`/`main`.
- **Observability & Monitoring:**
  - *Error Tracking:* Sentry / Firebase Crashlytics untuk menangkap crash/error real-time lengkap dengan versi rilis.
  - *Uptime & Health Check:* Pemantauan server 24/7 dengan alert ke WA/Telegram tim teknis jika server down menjelang jam kritis (03.00 WIB Dapur & 19.00 WIB Cutoff Cuti).
- **Backup & Disaster Recovery:** Backup otomatis database harian (*point-in-time recovery*) dengan retensi minimal 30 hari, plus uji restore berkala.
- **Prosedur Rollback:** Setiap rilis menyimpan artefak versi sebelumnya agar dapat dikembalikan (*rollback*) dalam < 5 menit jika ditemukan bug kritis pasca-rilis.

### G. Standar Web Production, SEO & Aksesibilitas
- **Technical SEO (Website):** `robots.txt`, `sitemap.xml`, `site.webmanifest`, OpenGraph metadata, Schema.org JSON-LD (`LocalBusiness` / `FoodEstablishment`), dan Clean URLs tanpa `.html` (dengan `.htaccess` 301 redirect + security headers + Gzip + caching).
- **Core Web Vitals:** Target LCP < 2.5s, CLS < 0.1, INP < 200ms.
- **Aksesibilitas (Ramah Lansia):** Ukuran teks body minimal 16px, kontras warna tinggi (WCAG AA), dan target sentuh tombol minimal 44×44 px.

---

## 14. Struktur File & Direktori Proyek

### Pilar 1: WEBSITE PUBLIK (5 file)

```
website/
├── index.html          ← Single-page landing (7 section utama)
├── privacy.html        ← Kebijakan Privasi (Wajib Play Store & UU PDP)
├── terms.html          ← Syarat & Ketentuan (Kuota, Cuti, Deposit Rantang)
├── css/style.css       ← Editorial Luxury theme terpusat
└── js/main.js          ← Form auto WA, kalkulator hemat, kalender, testimoni
```

### Pilar 2: APLIKASI — Otentikasi & Shared Assets (7 file)

```
app/
├── login.html          ← Halaman Login / OTP WA & Role Routing
└── shared/
    ├── style.css       ← Design system aplikasi (Editorial Luxury + Zero-Lag)
    ├── auth.js         ← Manajemen sesi & RBAC routing
    ├── storage.js      ← Data layer & abstraksi (localStorage → API produksi)
    ├── wa-helper.js    ← Formatter pesan WA & WABA helper
    ├── manifest.json   ← Web App Manifest (PWA & Play Store metadata)
    └── sw.js           ← Service Worker & Smart Media Cache Auto-Purge
```

### Pilar 2: APLIKASI — Mode Pelanggan (9 halaman)

```
app/pelanggan/
├── index.html          ← Dashboard Pelanggan (Kuota, Status, Rantang)
├── review.html         ← Review Makanan Harian (+6 jam pasca-POD)
├── chat.html           ← Chat Admin CS (3 Konteks)
├── pin-alamat.html     ← Pin Alamat (Rumah Tapak & Apartemen/Kantor)
├── kalender-cuti.html  ← Kalender (Sabtu–Minggu + Custom) & Cuti Auto-Approve
├── preferensi.html     ← Preferensi Menu & Alergi (Dual Input)
├── invoice.html        ← Invoice & Pembayaran (QRIS / VA)
├── lacak.html          ← Lacak Pengiriman & Galeri Foto POD
└── akun.html           ← Kode Referral, Cache Media & Hapus Akun (UU PDP)
```

### Pilar 2: APLIKASI — Mode Kurir (4 halaman)

```
app/kurir/
├── index.html          ← Dashboard Kurir (Stop vs Paket, Offline Queue, Rescue)
├── marathon.html       ← Mode Marathon Rute Cerdas (Google Maps Batch 10)
├── pod.html            ← Detail Antar & POD Live Camera (Geofencing + Kompresi)
└── rekap-wadah.html    ← Rekap Wadah Akhir Shift ke Dapur
```

### Pilar 2: APLIKASI — Mode Dapur & Packing (4 halaman)

```
app/dapur/
├── index.html          ← Dashboard & Kitchen Manifest Harian (Agregat + QC)
├── cetak-label.html    ← Cetak Stiker Barcode 80mm per Klaster Kurir
├── serah-terima.html   ← Scan/Checklist Serah Terima ke 42 Kurir
└── terima-rantang.html ← Verifikasi & Audit Rantang Kembali dari Kurir
```

### Pilar 2: APLIKASI — Mode Admin CS (7 halaman)

```
app/admin/
├── index.html          ← Dashboard Tugas Harian CS
├── chat.html           ← Live Chat CS 3 Tab (4 Admin Claim & WABA Masked)
├── kelola-customer.html← Onboarding & Kelola Customer (Assisted Entry)
├── kalender-menu.html  ← Kelola Kalender Menu & Hari Libur Custom
├── review.html         ← Kelola Review Pelanggan (ACC/SKIP)
├── report-kurir.html   ← Cek Report Kurir & Koordinasi Rescue
└── voucher.html        ← Voucher, Promo & Tracking Referral
```

### Pilar 2: APLIKASI — Mode Owner (7 halaman + inherit Admin & Dapur)

```
app/owner/
├── index.html          ← Dashboard Bisnis, Omset & Konversi Trial
├── data-pelanggan.html ← Master Data Lengkap Pelanggan (+ Export CSV)
├── keuangan.html       ← Laporan Keuangan, Rekonsiliasi & Buku Deposit
├── staff-kurir.html    ← Manajemen Staff, Dapur, 42 Kurir & Dispatcher
├── audit-rantang.html  ← Audit Rantang, Pickup Terakhir & Refund Deposit
├── audit-log.html      ← Audit Log Keamanan (Immutable Activity Log)
└── pengaturan.html     ← Pengaturan Sistem, Harga, Libur & Cutoff
```

### Dokumentasi Engineering & Release Management (4 file)

```
docs/
├── CHANGELOG.md        ← Riwayat perubahan resmi per versi (SemVer)
├── RELEASE_NOTES.md    ← Catatan rilis bisnis & Play Store "What's New"
├── API_SCHEMA.md       ← Dokumentasi skema database, API & webhook
└── RUNBOOK.md          ← SOP operasional, backup, monitoring & rollback
```

### Ringkasan Total File (Akurat & Konsisten)

| Pilar / Kategori | Modul | Jumlah File |
|:---|:---|:---:|
| Pilar 1 — Website | Landing Page, Legal & Assets | 5 |
| Pilar 2 — Shared | Login, Design System, Core JS & PWA | 7 |
| Pilar 2 — Aplikasi | Mode Pelanggan | 9 |
| Pilar 2 — Aplikasi | Mode Kurir | 4 |
| Pilar 2 — Aplikasi | Mode Dapur & Packing | 4 |
| Pilar 2 — Aplikasi | Mode Admin CS | 7 |
| Pilar 2 — Aplikasi | Mode Owner (+inherit Admin & Dapur) | 7 |
| Engineering Docs | Changelog, Release Notes, Schema & Runbook | 4 |
| **Total Keseluruhan** | | **47 file** |
