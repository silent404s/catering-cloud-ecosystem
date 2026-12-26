# Operational Runbook — Elisabeth's Kitchen Ecosystem
**Versi:** `v0.1.0` | **Jam Kritis Operasional:** 02.00–07.00 WIB (Dapur & Packing), 08.00–11.30 WIB (Pengantaran), 19.00–21.00 WIB (Cutoff Cuti & Kitchen Manifest)

## 1. Menjalankan Server Lokal (Development)
- Jalankan `start-dev.bat` (Windows) atau `node dev.cjs` di root proyek.
- Akses Website Publik di `http://localhost:5050/` dan Aplikasi di `http://localhost:5050/app/login`.

## 2. Prosedur Pre-Release & Deployment
1. Pastikan seluruh pengujian unit/E2E dan inspeksi browser (Desktop, Tablet, Mobile) menunjukkan **0 FAIL**.
2. Naikkan versi di `docs/CHANGELOG.md`, `docs/RELEASE_NOTES.md`, dan `versionName`/`versionCode` Android.
3. Buat tag Git (`git tag -a vX.Y.Z -m "Release vX.Y.Z"`).
4. Deploy ke `staging` → lakukan UAT singkat → promote ke `production`.

## 3. Prosedur Rollback Darurat (< 5 Menit)
- **Web/API:** Aktifkan kembali artefak rilis / Docker image versi stabil sebelumnya (`vX.Y.(Z-1)`), verifikasi health check, dan catat insiden.
- **Database:** Gunakan *point-in-time recovery* (backup otomatis harian, retensi 30 hari).

## 4. Penanganan Insiden Lapangan
- **Kurir Hilang Sinyal (Basement Apartemen):** Aplikasi otomatis menyimpan POD di *Offline Queue*; kurir cukup melanjutkan rute dan sync otomatis saat sinyal pulih.
- **Kurir Mogok / Sakit di Tengah Shift:** Admin CS / Owner buka *Report Kurir* → klik **Rescue / Transfer Stop** ke kurir klaster terdekat.
- **Libur Mendadak / Kendala Dapur:** Owner/Admin buka *Kelola Kalender Menu & Libur* → tandai tanggal sebagai **Libur Custom** → sistem otomatis menggeser kuota makan seluruh pelanggan aktif dan menyiarkan pengumuman.
