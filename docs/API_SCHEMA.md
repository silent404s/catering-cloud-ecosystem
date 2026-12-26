# API & Database Schema Contract — Elisabeth's Kitchen
**Versi Skema:** `v2.0.0` | **Prototipe:** `localStorage` (`ek_*` / `catering_*`) | **Produksi:** PostgreSQL + Object Storage + WebSocket

## 12 Entitas Inti

| No | Tabel Produksi | Key Prototipe | Deskripsi |
|:---|:---|:---|:---|
| 1 | `users_auth` | `ek_users_auth` | Akun pengguna, role (`pelanggan`, `kurir`, `dapur`, `admin`, `owner`), status aktif, sesi |
| 2 | `customers` | `catering_customers_db` | Profil pelanggan, lokasi (rumah/apartemen), pin GPS, paket, preferensi & alergi, kuota & `quotaExpiresAt`, referral |
| 3 | `menu_calendar` | `catering_menu_calendar` | Jadwal menu bulanan, status publish bulan depan, libur default (Sabtu–Minggu) & libur custom |
| 4 | `cuti_requests` | `ek_cuti_requests` | Cuti reguler (auto-approve H-1 < 20.00 WIB) & cuti darurat (> 20.00 WIB) |
| 5 | `live_chats` | `catering_live_chats_db` | Percakapan 3 tab, konteks, status *Claim* 4 Admin, handover, WABA masked ID |
| 6 | `pod_audits` | `catering_pod_audits` | Foto POD (1 foto sekali pakai / 2 foto rantang), GPS, geofencing distance, status wadah |
| 7 | `reviews` | `ek_reviews_db` | Rating harian 1–5, tag positif (`POS-*`) & masalah (`R-*`, `P-*`, `K-*`, `D-*`), moderasi `PENDING`/`ACC`/`SKIP` |
| 8 | `invoices_payments` | `ek_invoices_db` | Tagihan paket/trial/add-on, deposit Rp 150.000, status QRIS/VA auto-reconcile |
| 9 | `vouchers_referrals` | `ek_vouchers_db` | Kode voucher diskon/kompensasi, limit admin, klaim referral pelanggan |
| 10 | `couriers_routes` | `ek_couriers_routes` | 42 kurir, klaster Jakarta/Tangerang, urutan stop marathon, log rescue/transfer stop |
| 11 | `rantang_ledger` | `ek_rantang_ledger` | Mutasi rantang keluar/masuk, `rantangOutstanding`, tiket pickup terakhir & refund deposit |
| 12 | `audit_logs` | `ek_audit_logs` | Log permanen (*immutable*) untuk aksi sensitif (actor, role, action, target, before, after, timestamp) |

## Kontrak Integrasi Produksi (Fase 2)
- **Payment Gateway Webhook (`POST /api/webhooks/payment`):** Verifikasi signature Midtrans/Xendit → ubah status invoice `PAID` → aktifkan kuota pelanggan otomatis → kirim notifikasi WA/Push.
- **WABA Webhook (`POST /api/webhooks/waba`):** Terima pesan WA pelanggan → petakan ke `customer_id` dengan `phoneMasked` untuk panel Admin CS tanpa ekspos nomor asli.
- **POD Upload (`POST /api/pod/upload`):** Terima foto WebP/JPEG terkompresi (≤ 150 KB) → simpan ke S3/R2 → validasi geofencing ≤ 100m → update status stop & trigger notifikasi +6 jam review.
