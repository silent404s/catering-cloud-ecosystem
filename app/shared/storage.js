(function (global) {
  'use strict';

  const KEYS = {
    USERS: 'ek_users_auth',
    SESSION: 'ek_active_session',
    CUSTOMERS: 'catering_customers_db',
    MENU: 'catering_menu_calendar',
    CUTI: 'ek_cuti_requests',
    CHATS: 'catering_live_chats_db',
    POD: 'catering_pod_audits',
    REVIEWS: 'ek_reviews_db',
    INVOICES: 'ek_invoices_db',
    VOUCHERS: 'ek_vouchers_db',
    COURIERS: 'ek_couriers_routes',
    RANTANG: 'ek_rantang_ledger',
    AUDIT: 'ek_audit_logs',
    SETTINGS: 'ek_system_settings',
    MARKETING: 'ek_marketing_settings',
    LEADS: 'ek_ads_leads_log',
    DISCOUNTS: 'ek_customer_discounts',
    AUTOTEXT: 'ek_autotext_templates',
    PING: 'catering_chat_ping',
    OFFLINE_POD: 'ek_offline_pod_queue'
  };

  const SERVICE_AREAS = {
    'Jakarta Utara': ['Pantai Indah Kapuk 1 (PIK 1 / Golf Island)', 'Kelapa Gading', 'Sunter', 'Pluit', 'Penjaringan', 'Muara Karang', 'Tanjung Priok', 'Koja', 'Pademangan', 'Ancol'],
    'Jakarta Barat': ['Puri Indah', 'Kembangan', 'Kebon Jeruk', 'Meruya', 'Grogol Petamburan', 'Tanjung Duren', 'Tomang', 'Cengkareng', 'Kalideres', 'Green Garden', 'Taman Palem', 'Daan Mogot'],
    'Jakarta Timur': ['Cakung', 'Rawamangun', 'Pulomas', 'Pulo Gadung', 'Duren Sawit', 'Pondok Kelapa', 'Cipinang', 'Jatinegara', 'Matraman', 'Kramat Jati', 'Klender'],
    'Jakarta Pusat': ['Menteng', 'Cikini', 'Gambir', 'Tanah Abang', 'Thamrin', 'Senen', 'Kemayoran', 'Sawah Besar', 'Cempaka Putih', 'Johar Baru'],
    'Jakarta Selatan': ['Kebayoran Baru', 'Senopati', 'Dharmawangsa', 'Gandaria', 'Pondok Indah', 'Cilandak', 'Kemang', 'Tebet', 'Kuningan', 'Setiabudi', 'Pancoran', 'Pasar Minggu', 'Jagakarsa'],
    'Tangerang Kota': ['Tangerang City', 'Karawaci', 'Modernland', 'Cipondoh', 'Banjar Wijaya', 'Poris', 'Batuceper', 'Ciledug', 'Larangan', 'Karangtengah', 'Neglasari', 'Jatiuwung'],
    'Tangerang Selatan (Tangsel)': ['BSD City', 'Serpong', 'Serpong Utara', 'Alam Sutera', 'Bintaro Jaya (Sektor 1-9)', 'Pondok Aren', 'Ciputat', 'Ciputat Timur', 'Pamulang', 'Setu'],
    'Kabupaten Tangerang': ['Pantai Indah Kapuk 2 (PIK 2 / Kosambi / Pasir Putih)', 'Gading Serpong', 'Kelapa Dua', 'Lippo Karawaci Barat', 'Curug', 'Legok', 'Cisauk', 'Pagedangan', 'Cikupa (Citra Raya)', 'Pasar Kemis', 'Suvarna Sutera']
  };

  const REVIEW_TAGS = {
    positive: [
      { code: 'POS-01', label: 'Masakan enak', cat: 'Rasa' },
      { code: 'POS-02', label: 'Rasa pas di lidah', cat: 'Rasa' },
      { code: 'POS-03', label: 'Bumbu meresap', cat: 'Rasa' },
      { code: 'POS-04', label: 'Porsi pas', cat: 'Porsi' },
      { code: 'POS-05', label: 'Porsi banyak', cat: 'Porsi' },
      { code: 'POS-06', label: 'Nyaman di perut', cat: 'Kondisi' },
      { code: 'POS-07', label: 'Makanan masih hangat', cat: 'Kondisi' },
      { code: 'POS-08', label: 'Anak suka / balita lahap', cat: 'Kondisi' },
      { code: 'POS-09', label: 'Pengiriman tepat waktu', cat: 'Pengiriman' },
      { code: 'POS-10', label: 'Wadah bersih & rapi', cat: 'Pengiriman' }
    ],
    issues: [
      { code: 'R-01', label: 'Terlalu asin', cat: 'Rasa' },
      { code: 'R-02', label: 'Kurang asin / hambar', cat: 'Rasa' },
      { code: 'R-03', label: 'Terlalu pedas', cat: 'Rasa' },
      { code: 'R-04', label: 'Kurang bumbu', cat: 'Rasa' },
      { code: 'R-05', label: 'Bau amis', cat: 'Rasa' },
      { code: 'R-06', label: 'Terlalu manis', cat: 'Rasa' },
      { code: 'R-07', label: 'Rasa tidak seperti biasa', cat: 'Rasa' },
      { code: 'P-01', label: 'Porsi nasi kurang', cat: 'Porsi' },
      { code: 'P-02', label: 'Porsi lauk kurang', cat: 'Porsi' },
      { code: 'P-03', label: 'Porsi sayur kurang', cat: 'Porsi' },
      { code: 'P-04', label: 'Porsi sup kurang', cat: 'Porsi' },
      { code: 'K-01', label: 'Makanan dingin', cat: 'Kondisi' },
      { code: 'K-02', label: 'Nasi terlalu lembek', cat: 'Kondisi' },
      { code: 'K-03', label: 'Nasi terlalu keras', cat: 'Kondisi' },
      { code: 'K-04', label: 'Lauk terlalu kering', cat: 'Kondisi' },
      { code: 'K-05', label: 'Lauk terlalu berminyak', cat: 'Kondisi' },
      { code: 'K-06', label: 'Sayur terlalu matang', cat: 'Kondisi' },
      { code: 'K-07', label: 'Makanan tumpah', cat: 'Kondisi' },
      { code: 'D-01', label: 'Datang terlambat (>11.30)', cat: 'Pengiriman' },
      { code: 'D-02', label: 'Wadah kotor / penyok', cat: 'Pengiriman' },
      { code: 'D-03', label: 'Menu tertukar', cat: 'Pengiriman' },
      { code: 'D-04', label: 'Tidak sesuai kalender', cat: 'Pengiriman' },
      { code: 'D-05', label: 'Rantang semalam belum diambil', cat: 'Pengiriman' }
    ]
  };

  const DEFAULT_MENUS = [
    { main: 'Ayam Goreng Lengkuas', side: 'Tahu Tempe Bacem', veg: 'Sayur Asem Jakarta', soup: 'Sup Jagung Manis', kidSafe: true },
    { main: 'Empal Gepuk Daging', side: 'Perkedel Kentang', veg: 'Tumis Buncis Wortel', soup: 'Soto Ayam Bening', kidSafe: true },
    { main: 'Ikan Gurame Asam Manis', side: 'Bakwan Jagung', veg: 'Capcay Kuah Bening', soup: 'Sup Kimlo Rumahan', kidSafe: true },
    { main: 'Ayam Bakar Madu', side: 'Telur Pindang Kecap', veg: 'Tumis Labu Siam', soup: 'Sayur Bayam Bening', kidSafe: true },
    { main: 'Semur Daging Kentang', side: 'Tahu Isi Sayur', veg: 'Cah Brokoli Jamur', soup: 'Sup Makaroni Ayam', kidSafe: true },
    { main: 'Soto Betawi Susu', side: 'Emping & Perkedel', veg: 'Acar Kuning Segar', soup: 'Kaldu Sapi Gurih', kidSafe: true },
    { main: 'Ayam Woku Kemangi', side: 'Tempe Mendoan', veg: 'Tumis Kangkung Bawang', soup: 'Sup Oyong Soun', kidSafe: false },
    { main: 'Bistik Sapi Rumahan', side: 'Kentang Mentega', veg: 'Setup Buncis Wortel', soup: 'Sup Krim Jagung', kidSafe: true },
    { main: 'Salmon Teriyaki', side: 'Tamagoyaki Lembut', veg: 'Tumis Pokcoy Bawang', soup: 'Sup Miso Tahu', kidSafe: true },
    { main: 'Opor Ayam Kampung', side: 'Telur Balado Pisah', veg: 'Sambal Goreng Labu', soup: 'Sayur Lodeh Gurih', kidSafe: true }
  ];

  function maskPhone(phone) {
    const clean = String(phone || '').replace(/\D/g, '');
    if (clean.length < 8) return '08**-****-****';
    return clean.slice(0, 4) + '-****-' + clean.slice(-4);
  }

  function censorName(fullName) {
    if (!fullName) return 'Pelanggan';
    const parts = fullName.trim().split(/\s+/);
    const honorifics = ['ibu', 'bapak', 'bpk', 'mbak', 'mas', 'pak', 'bu'];
    let prefix = '';
    let idx = 0;
    if (parts.length > 1 && honorifics.includes(parts[0].toLowerCase().replace('.', ''))) {
      prefix = parts[0] + ' ';
      idx = 1;
    }
    const first = parts[idx] || '';
    const last = parts[idx + 1] || '';
    const cf = first.length <= 2 ? first[0] + '*' : first[0] + '***' + first[first.length - 1];
    const cl = last ? ' ' + last[0].toUpperCase() + '.' : '';
    return prefix + cf + cl;
  }

  function formatRupiah(num) {
    return 'Rp ' + Math.round(Number(num || 0)).toLocaleString('id-ID');
  }

  function nowWIB() {
    const d = new Date();
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' +
      d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB';
  }

  function seedIfEmpty() {
    if (!localStorage.getItem(KEYS.SETTINGS)) {
      localStorage.setItem(KEYS.SETTINGS, JSON.stringify({
        version: '1.1.0',
        waAdmin: '6281234567890',
        cutoffCutiHour: 20,
        cutoffKitchenHour: 21,
        quotaExpiryDays: 45,
        maxRantangDebt: 3,
        geofenceRadiusMeters: 100,
        depositAmount: 150000,
        defaultOffDays: [6, 0], // Sabtu & Minggu
        prices: {
          trial3: 295000,
          trial5: 475000,
          personal1: 1150000,
          family2: 1650000,
          family3: 2100000,
          family4: 2500000
        }
      }));
    }

    if (!localStorage.getItem(KEYS.MARKETING)) {
      localStorage.setItem(KEYS.MARKETING, JSON.stringify({
        enabled: true,
        metaPixelId: '',
        metaDomainVerify: '',
        metaCapiToken: '',
        ga4Id: '',
        googleAdsId: '',
        gtmId: '',
        tiktokPixelId: '',
        appendUtmToWa: true,
        events: {
          pageView: true,
          viewContent: true,
          calculateSavings: true,
          lead: true,
          purchase: true
        }
      }));
    }

    if (!localStorage.getItem(KEYS.LEADS)) {
      localStorage.setItem(KEYS.LEADS, JSON.stringify([
        { id: 'EVT-101', event: 'Lead', channel: 'Meta Pixel + GA4', utmSource: 'facebook', utmCampaign: 'promo-trial-jkt', detail: 'Form Inquiry WA — Paket Trial 5 Hari (Jakarta Selatan)', value: 475000, timestamp: '26 Des 2026, 14:02:11 WIB' }
      ]));
    }

    if (!localStorage.getItem(KEYS.DISCOUNTS)) {
      localStorage.setItem(KEYS.DISCOUNTS, JSON.stringify([
        { id: 'DISC-001', customerId: 'CUST-JKT-0901', customerName: 'Bapak Hendra Wijaya', amount: 50000, reason: 'Potongan kompensasi sup dingin PIK 1', appliedTo: 'INV-2026-901', givenBy: 'Admin Diana', status: 'APPLIED', timestamp: '26 Des 2026, 12:20 WIB' }
      ]));
    }

    const DEFAULT_AUTOTEXT = [
      { id: 'AT-01', code: '#halo', cat: 'Pembuka', title: 'Salam Pembuka', text: "Halo Ibu/Bapak, selamat datang di Elisabeth's Kitchen.\nAda yang bisa kami bantu hari ini?" },
      { id: 'AT-02', code: '#halo-baru', cat: 'Pembuka', title: 'Pembuka Calon Pelanggan', text: "Halo Ibu/Bapak, terima kasih sudah menghubungi Elisabeth's Kitchen.\nBoleh dibantu infokan area pengantaran (Jakarta/Tangerang) dan untuk berapa orang ya?" },
      { id: 'AT-03', code: '#menu', cat: 'Menu', title: 'Menu Hari Ini & Besok', type: 'dynamic_menu' },
      { id: 'AT-04', code: '#harga', cat: 'Paket', title: 'Daftar Paket & Harga', type: 'dynamic_packages' },
      { id: 'AT-05', code: '#trial', cat: 'Paket', title: 'Info Paket Trial', text: "Untuk mencoba rasa terlebih dahulu, tersedia Paket Trial (2 orang):\n- Trial 3 Hari: Rp 295.000\n- Trial 5 Hari: Rp 475.000\nMenggunakan wadah food-grade sekali pakai (tanpa deposit rantang). Ingin mulai hari apa?" },
      { id: 'AT-06', code: '#promo', cat: 'Promo', title: 'Promo & Voucher Aktif', type: 'dynamic_promo' },
      { id: 'AT-07', code: '#bayar', cat: 'Bayar', title: 'Cara Bayar & Resi', text: "Pembayaran dapat dilakukan langsung via QRIS atau Virtual Account di menu Invoice aplikasi.\nSetelah pembayaran terverifikasi, kuota makan otomatis aktif dan resi resmi langsung kami kirimkan ke WhatsApp Ibu/Bapak." },
      { id: 'AT-08', code: '#cuti', cat: 'Operasional', title: 'Aturan Cuti & Libur', text: "Info Cuti Elisabeth's Kitchen:\n- Dapur buka Senin–Jumat (libur Sabtu & Minggu + libur nasional yang diumumkan).\n- Cuti reguler cukup klik Saklar Cuti di aplikasi sebelum H-1 pukul 20.00 WIB (otomatis disetujui & kuota bergeser +1 hari).\n- Masa berlaku kuota 20 hari makan adalah 45 hari kalender." },
      { id: 'AT-09', code: '#cuti-acc', cat: 'Operasional', title: 'Konfirmasi Cuti OK', text: "Baik Ibu/Bapak, pengajuan cuti sudah kami catat.\nJadwal pengantaran pada tanggal tersebut sudah diliburkan dan kuota makan otomatis mundur +1 hari." },
      { id: 'AT-10', code: '#area', cat: 'Operasional', title: 'Area Layanan JKT & TNG', text: "Area Layanan Elisabeth's Kitchen:\nKami melayani 5 Kota Administrasi Jakarta (termasuk PIK 1) serta Tangerang Kota, Tangerang Selatan (BSD, Alam Sutera, Bintaro), dan Kabupaten Tangerang (PIK 2, Gading Serpong). Mendukung Rumah Tapak maupun Apartemen/Kantor." },
      { id: 'AT-11', code: '#apartemen', cat: 'Operasional', title: 'Info Kirim Apartemen', text: "Untuk pengantaran ke Apartemen/Kantor, mohon cantumkan:\n- Nama Apartemen & Tower\n- Lantai & Nomor Unit\n- Instruksi titip (Lobby / Drop-box / Security)\nKurir kami akan selalu mengirim foto bukti titip ber-watermark saat paket tiba." },
      { id: 'AT-12', code: '#jam', cat: 'Operasional', title: 'Jam Pengantaran', text: "Makanan dimasak segar mulai pukul 02.00 WIB dan diantar pagi hari agar tiba sebelum pukul 11.30 WIB.\nIbu/Bapak juga dapat memantau posisi kurir dan foto bukti tiba langsung di menu Lacak Pengiriman." },
      { id: 'AT-13', code: '#rantang', cat: 'Operasional', title: 'Deposit & Rantang 304', text: "Info Rantang Stainless 304:\n- Paket bulanan memakai rantang stainless food grade 304 (deposit Rp 150.000/paket, dikembalikan 100% saat berhenti & wadah lengkap).\n- Mohon letakkan rantang kosong kemarin di pagar/drop-box keesokan paginya agar dapat ditarik kurir." },
      { id: 'AT-14', code: '#alergi', cat: 'Menu', title: 'Request Non-Pedas & Alergi', text: "Kami menerima pengaturan preferensi:\n- Non-Pedas Balita (0% cabai) & Sambal Dipisah\n- Pantang Daging Sapi (otomatis ganti Ayam/Telur)\n- Pantang Seafood/Ikan (otomatis ganti Ayam/Tahu)\n- Ramah GERD, Rendah Garam/Gula, dan alergi khusus\nIbu/Bapak bisa atur di aplikasi atau infokan di sini agar kami bantu isikan." },
      { id: 'AT-15', code: '#maaf', cat: 'Keluhan', title: 'Permintaan Maaf Keluhan', text: "Mohon maaf atas ketidaknyamanan yang Ibu/Bapak alami.\nLaporan ini langsung kami teruskan ke tim dapur/operasional untuk perbaikan hari ini juga. Terima kasih banyak atas masukannya agar kualitas kami terus terjaga." },
      { id: 'AT-16', code: '#telat', cat: 'Keluhan', title: 'Info Kurir Terlambat', text: "Mohon maaf atas keterlambatan pengantaran hari ini dikarenakan kondisi lalu lintas/cuaca di jalur klaster.\nKurir kami sedang menuju alamat Ibu/Bapak dan segera mengirimkan foto bukti tiba begitu sampai." },
      { id: 'AT-17', code: '#followup', cat: 'Promo', title: 'Reminder Perpanjangan', text: "Halo Ibu/Bapak, sekadar mengingatkan kuota makan di Elisabeth's Kitchen tersisa beberapa hari lagi.\nJika ingin lanjut tanpa jeda, silakan perpanjang melalui menu Invoice atau konfirmasi di sini agar jadwal tetap aman." },
      { id: 'AT-18', code: '#tutup', cat: 'Penutup', title: 'Salam Penutup', text: "Terima kasih banyak Ibu/Bapak sudah mempercayakan hidangan keluarga kepada Elisabeth's Kitchen.\nSemoga sehat selalu dan selamat menikmati hidangan hari ini. Jika ada hal lain, silakan chat kami kapan saja ya." }
    ];

    const existingAT = get(KEYS.AUTOTEXT, []);
    if (!existingAT.length || !existingAT[0].code) {
      localStorage.setItem(KEYS.AUTOTEXT, JSON.stringify(DEFAULT_AUTOTEXT));
    } else {
      let changed = false;
      DEFAULT_AUTOTEXT.forEach(def => {
        if (!existingAT.some(e => e.code === def.code)) {
          existingAT.push(def);
          changed = true;
        }
      });
      if (changed) localStorage.setItem(KEYS.AUTOTEXT, JSON.stringify(existingAT));
    }

    if (!localStorage.getItem(KEYS.USERS)) {
      localStorage.setItem(KEYS.USERS, JSON.stringify([
        { id: 'USR-CUST-1', name: 'Ibu Ratna Kumala', role: 'pelanggan', customerId: 'CUST-JKT-0842', phone: '081234567890', active: true },
        { id: 'USR-KURIR-4', name: 'Mas Budi Santoso', role: 'kurir', courierId: 'KUR-04', cluster: 'Jakarta Selatan — Kemang', phone: '081299001122', active: true },
        { id: 'USR-DAPUR-1', name: 'Chef Anton & Tim Packing', role: 'dapur', phone: '081288776655', active: true },
        { id: 'USR-ADM-1', name: 'Admin Diana', role: 'admin', phone: '081277665544', active: true },
        { id: 'USR-ADM-2', name: 'Admin Siti', role: 'admin', phone: '081277665545', active: true },
        { id: 'USR-OWN-1', name: 'Elisabeth (Owner)', role: 'owner', phone: '081100009999', active: true }
      ]));
    }

    if (!localStorage.getItem(KEYS.CUSTOMERS)) {
      localStorage.setItem(KEYS.CUSTOMERS, JSON.stringify([
        {
          id: 'CUST-JKT-0842',
          name: 'Ibu Ratna Kumala',
          phone: '081234567890',
          since: 'Januari 2025',
          city: 'Jakarta Selatan',
          district: 'Kemang',
          locationType: 'apartment',
          addressDetail: 'Apartemen Kemang Village, Tower Tiffany Lt. 12 Unit 12B — Titip Drop-box Lobby',
          coordinates: { lat: -6.261530, lng: 106.812140 },
          packageType: 'Paket 4 Orang (4 Menu Favorit)',
          packageCount: 2,
          containerType: 'rantang',
          rantangOutstanding: 2,
          courierId: 'KUR-04',
          stopNo: 1,
          preferences: {
            spiceLevel: 'non-pedas-balita',
            sambalSeparated: true,
            meatRestrictions: ['no-beef'],
            healthDiet: ['gerd-friendly'],
            allergies: ['seafood-shrimp'],
            customNotes: 'Anak balita alergi udang, mohon kuah sup tanpa kaldu ebi'
          },
          quotaRemaining: 14,
          quotaTotal: 20,
          quotaExpiresAt: '2027-01-20',
          referralCode: 'RATNA-EK842',
          ltv: 28500000,
          depositPaid: 300000,
          status: 'active'
        },
        {
          id: 'CUST-JKT-0843',
          name: 'Ibu Sarah Amelia',
          phone: '081345678901',
          since: 'Maret 2025',
          city: 'Jakarta Selatan',
          district: 'Kemang',
          locationType: 'house',
          addressDetail: 'Jl. Kemang Timur No. 18, Pagar Hitam Bel Putih',
          coordinates: { lat: -6.263110, lng: 106.815400 },
          packageType: 'Paket 3 Orang (3 Menu)',
          packageCount: 1,
          containerType: 'rantang',
          rantangOutstanding: 1,
          courierId: 'KUR-04',
          stopNo: 2,
          preferences: {
            spiceLevel: 'normal',
            sambalSeparated: true,
            meatRestrictions: [],
            healthDiet: [],
            allergies: [],
            customNotes: 'Gantung rantang di pengait kiri pagar'
          },
          quotaRemaining: 11,
          quotaTotal: 20,
          quotaExpiresAt: '2027-01-18',
          referralCode: 'SARAH-EK843',
          ltv: 19200000,
          depositPaid: 150000,
          status: 'active'
        },
        {
          id: 'CUST-JKT-0901',
          name: 'Bapak Hendra Wijaya',
          phone: '081511223344',
          since: 'Juli 2025',
          city: 'Jakarta Utara',
          district: 'Pantai Indah Kapuk 1 (PIK 1 / Golf Island)',
          locationType: 'house',
          addressDetail: 'Cluster Gold Coast Blok C No. 9, PIK 1',
          coordinates: { lat: -6.108810, lng: 106.740520 },
          packageType: 'Paket 2 Orang (2 Menu)',
          packageCount: 1,
          containerType: 'rantang',
          rantangOutstanding: 3,
          courierId: 'KUR-11',
          stopNo: 1,
          preferences: {
            spiceLevel: 'non-pedas-balita',
            sambalSeparated: false,
            meatRestrictions: ['no-seafood'],
            healthDiet: ['low-salt'],
            allergies: [],
            customNotes: 'Untuk orang tua, mohon rendah garam'
          },
          quotaRemaining: 5,
          quotaTotal: 20,
          quotaExpiresAt: '2027-01-08',
          referralCode: 'HENDRA-EK901',
          ltv: 11400000,
          depositPaid: 150000,
          status: 'active'
        },
        {
          id: 'CUST-TNG-1022',
          name: 'Ibu Nadia Putri',
          phone: '081788990011',
          since: 'Desember 2026',
          city: 'Kabupaten Tangerang',
          district: 'Pantai Indah Kapuk 2 (PIK 2 / Kosambi / Pasir Putih)',
          locationType: 'house',
          addressDetail: 'Cluster Pasadena PIK 2 No. 22',
          coordinates: { lat: -6.065200, lng: 106.701120 },
          packageType: 'Paket Trial 5 Hari',
          packageCount: 1,
          containerType: 'disposable',
          rantangOutstanding: 0,
          courierId: 'KUR-04',
          stopNo: 3,
          preferences: {
            spiceLevel: 'normal',
            sambalSeparated: true,
            meatRestrictions: [],
            healthDiet: [],
            allergies: [],
            customNotes: 'Coba Trial dulu sebelum lanjut bulanan'
          },
          quotaRemaining: 3,
          quotaTotal: 5,
          quotaExpiresAt: '2027-01-04',
          referralCode: 'NADIA-EK022',
          ltv: 475000,
          depositPaid: 0,
          status: 'trial'
        },
        {
          id: 'CUST-TNG-0774',
          name: 'Ibu Liana Tanoto',
          phone: '081822334455',
          since: 'Mei 2025',
          city: 'Tangerang Selatan (Tangsel)',
          district: 'BSD City',
          locationType: 'house',
          addressDetail: 'The Zora BSD Cluster Keia No. 15',
          coordinates: { lat: -6.288910, lng: 106.642310 },
          packageType: 'Paket Personal (1 Orang)',
          packageCount: 1,
          containerType: 'rantang',
          rantangOutstanding: 1,
          courierId: 'KUR-22',
          stopNo: 1,
          preferences: {
            spiceLevel: 'normal',
            sambalSeparated: true,
            meatRestrictions: [],
            healthDiet: ['low-sugar'],
            allergies: [],
            customNotes: 'Berhenti akhir bulan, mohon pickup rantang terakhir'
          },
          quotaRemaining: 0,
          quotaTotal: 20,
          quotaExpiresAt: '2026-12-26',
          referralCode: 'LIANA-EK774',
          ltv: 9200000,
          depositPaid: 150000,
          status: 'ending_pickup'
        }
      ]));
    }

    if (!localStorage.getItem(KEYS.MENU)) {
      localStorage.setItem(KEYS.MENU, JSON.stringify({
        publishNextMonth: false,
        defaultOffDays: [6, 0],
        customHolidays: ['2026-12-25', '2027-01-01'],
        days: {}
      }));
    }

    if (!localStorage.getItem(KEYS.CUTI)) {
      localStorage.setItem(KEYS.CUTI, JSON.stringify([
        { id: 'CUTI-001', customerId: 'CUST-JKT-0842', customerName: 'Ibu Ratna Kumala', date: '2026-12-30', type: 'reguler', status: 'APPROVED_AUTO', createdAt: '25 Des 2026, 17:40 WIB' },
        { id: 'CUTI-002', customerId: 'CUST-JKT-0843', customerName: 'Ibu Sarah Amelia', date: '2026-12-28', type: 'darurat', reason: 'Anak mendadak demam harus ke RS', status: 'PENDING_ADMIN', createdAt: '26 Des 2026, 20:35 WIB' }
      ]));
    }

    if (!localStorage.getItem(KEYS.CHATS)) {
      localStorage.setItem(KEYS.CHATS, JSON.stringify([
        {
          id: 'CHAT-101',
          tab: 'pelanggan',
          context: 'layanan',
          customerId: 'CUST-JKT-0843',
          senderName: 'Ibu Sarah Amelia',
          phoneMasked: '0813-****-8901',
          claimedBy: null,
          cutiTicketId: 'CUTI-002',
          messages: [
            { from: 'user', text: '[TIKET CUTI DARURAT] Mohon maaf lewat jam 20.00 WIB, besok tanggal 28 Des kami izin cuti karena anak mendadak ke RS.', time: '20:35 WIB' }
          ]
        },
        {
          id: 'CHAT-102',
          tab: 'pelanggan',
          context: 'keluhan',
          customerId: 'CUST-JKT-0901',
          senderName: 'Bapak Hendra Wijaya',
          phoneMasked: '0815-****-3344',
          claimedBy: 'Admin Diana',
          messages: [
            { from: 'user', text: 'Halo admin, kemarin sup jagungnya agak dingin saat sampai PIK 1.', time: '12:15 WIB' },
            { from: 'admin', adminName: 'Admin Diana', text: 'Mohon maaf Bapak Hendra, laporan langsung kami teruskan ke dapur subuh untuk perbaikan thermal bag klaster PIK 1.', time: '12:18 WIB' }
          ]
        },
        {
          id: 'CHAT-201',
          tab: 'baru',
          context: 'pertanyaan',
          senderName: 'Ibu Melissa (Inquiry Web)',
          phoneMasked: '0819-****-4410',
          claimedBy: null,
          messages: [
            { from: 'user', text: 'Halo, saya dari Alam Sutera mau coba Paket Trial 5 hari untuk 2 orang mulai Senin depan.', time: '14:05 WIB' }
          ]
        },
        {
          id: 'CHAT-301',
          tab: 'kurir',
          context: 'keluhan',
          senderName: 'Mas Budi (Kurir #04 Kemang)',
          phoneMasked: 'KUR-04',
          claimedBy: 'Admin Siti',
          messages: [
            { from: 'user', text: 'Lapor min, gerbang Cluster Kemang Timur sedang ada perbaikan jalan, izin parkir 80m dari pagar.', time: '09:50 WIB' }
          ]
        }
      ]));
    }

    if (!localStorage.getItem(KEYS.REVIEWS)) {
      localStorage.setItem(KEYS.REVIEWS, JSON.stringify([
        {
          id: 'REV-001',
          customerId: 'CUST-JKT-0843',
          customerName: 'Ibu Sarah Amelia',
          since: 'Maret 2025',
          rating: 5,
          tags: ['POS-01', 'POS-03', 'POS-08'],
          comment: 'Ayam Goreng Lengkuas selalu jadi favorit di rumah. Anak saya yang biasanya susah makan jadi lahap, porsi pas dan bumbu meresap.',
          menu: 'Ayam Goreng Lengkuas + Sayur Asem + Sup Jagung Manis',
          date: '24 Desember 2026',
          status: 'ACC'
        },
        {
          id: 'REV-002',
          customerId: 'CUST-JKT-0901',
          customerName: 'Bapak Hendra Wijaya',
          since: 'Juli 2025',
          rating: 5,
          tags: ['POS-02', 'POS-10'],
          comment: 'Sangat terbantu karena sambal dipisah dan non-pedas untuk balita benar-benar konsisten. Rantang stainless juga selalu bersih dan rapi.',
          menu: 'Empal Gepuk + Tumis Buncis + Soto Ayam Bening',
          date: '22 Desember 2026',
          status: 'ACC'
        },
        {
          id: 'REV-003',
          customerId: 'CUST-JKT-0842',
          customerName: 'Ibu Ratna Kumala',
          since: 'Januari 2025',
          rating: 5,
          tags: ['POS-09', 'POS-10'],
          comment: 'Pengantaran ke apartemen Kemang selalu tepat waktu sebelum jam makan siang, lengkap dengan foto bukti titip di drop-box lobby.',
          menu: 'Ikan Gurame Asam Manis + Capcay + Sup Kimlo',
          date: '19 Desember 2026',
          status: 'ACC'
        },
        {
          id: 'REV-004',
          customerId: 'CUST-JKT-0901',
          customerName: 'Bapak Hendra Wijaya',
          since: 'Juli 2025',
          rating: 2,
          tags: ['K-01', 'R-03'],
          comment: 'Sambal ayam woku hari ini terasa terlalu pedas dan sup agak dingin saat tiba.',
          menu: 'Ayam Woku Kemangi + Sup Oyong Soun',
          date: '25 Desember 2026',
          status: 'SKIP'
        },
        {
          id: 'REV-005',
          customerId: 'CUST-TNG-1022',
          customerName: 'Ibu Nadia Putri',
          since: 'Desember 2026',
          rating: 5,
          tags: ['POS-01', 'POS-04', 'POS-07'],
          comment: 'Baru hari kedua Paket Trial di PIK 2, masakannya bersih, hangat, dan tidak bikin enek MSG. Kemungkinan lanjut bulanan!',
          menu: 'Ayam Bakar Madu + Sayur Bayam Bening',
          date: '26 Desember 2026',
          status: 'PENDING'
        }
      ]));
    }

    if (!localStorage.getItem(KEYS.POD)) {
      localStorage.setItem(KEYS.POD, JSON.stringify([
        {
          id: 'POD-C04-0842',
          stopNo: 1,
          customerId: 'CUST-JKT-0842',
          customerName: 'Ibu Ratna Kumala',
          locationType: 'apartment',
          address: 'Apartemen Kemang Village, Tower Tiffany Lt. 12 Unit 12B',
          coordinates: '-6.261530, 106.812140',
          distanceMeters: 18,
          courierId: 'KUR-04',
          courierName: 'Mas Budi Santoso',
          packagingType: 'rantang',
          packageCount: 2,
          rantangRetrieved: 2,
          timestamp: '26 Des 2026, 10:12:08 WIB',
          photoCount: 2,
          status: 'TERKIRIM & WADAH DITARIK'
        }
      ]));
    }

    if (!localStorage.getItem(KEYS.INVOICES)) {
      localStorage.setItem(KEYS.INVOICES, JSON.stringify([
        { id: 'INV-2026-842', customerId: 'CUST-JKT-0842', customerName: 'Ibu Ratna Kumala', item: 'Paket 4 Orang (2 Paket) + Deposit', amount: 5300000, method: 'QRIS Auto-Reconcile', status: 'PAID', date: '01 Des 2026' },
        { id: 'INV-2026-843', customerId: 'CUST-JKT-0843', customerName: 'Ibu Sarah Amelia', item: 'Paket 3 Orang (20 Hari)', amount: 2100000, method: 'Virtual Account BCA', status: 'PAID', date: '05 Des 2026' },
        { id: 'INV-2026-901', customerId: 'CUST-JKT-0901', customerName: 'Bapak Hendra Wijaya', item: 'Perpanjangan Paket 2 Orang', amount: 1650000, method: 'Menunggu Pembayaran', status: 'UNPAID', date: '26 Des 2026' },
        { id: 'INV-2026-022', customerId: 'CUST-TNG-1022', customerName: 'Ibu Nadia Putri', item: 'Paket Trial 5 Hari', amount: 475000, method: 'QRIS Auto-Reconcile', status: 'PAID', date: '24 Des 2026' }
      ]));
    }

    if (!localStorage.getItem(KEYS.VOUCHERS)) {
      localStorage.setItem(KEYS.VOUCHERS, JSON.stringify([
        { code: 'LOYALTY100', title: 'Perpanjangan Tepat Waktu', discount: 100000, maxUsage: 50, used: 18, active: true },
        { code: 'REFERRAL75', title: 'Bonus Ajak Teman', discount: 75000, maxUsage: 200, used: 42, active: true },
        { code: 'TRIALUP50', title: 'Upgrade Trial ke Bulanan', discount: 50000, maxUsage: 100, used: 14, active: true }
      ]));
    }

    if (!localStorage.getItem(KEYS.COURIERS)) {
      localStorage.setItem(KEYS.COURIERS, JSON.stringify([
        { id: 'KUR-04', name: 'Mas Budi Santoso', cluster: 'Jakarta Selatan — Kemang', stopsTotal: 3, stopsDone: 1, packagesTotal: 4, packagesDone: 2, onTimeRate: 98, status: 'ON_ROUTE', kitchenHandover: true },
        { id: 'KUR-11', name: 'Mas Agus Pratama', cluster: 'Jakarta Utara — PIK 1', stopsTotal: 38, stopsDone: 24, packagesTotal: 44, packagesDone: 29, onTimeRate: 96, status: 'ON_ROUTE', kitchenHandover: true },
        { id: 'KUR-22', name: 'Mas Riko Saputra', cluster: 'Tangsel — BSD City', stopsTotal: 41, stopsDone: 41, packagesTotal: 46, packagesDone: 46, onTimeRate: 99, status: 'COMPLETED', kitchenHandover: true },
        { id: 'KUR-35', name: 'Mas Dedi Kurniawan', cluster: 'Jakarta Barat — Puri Indah', stopsTotal: 36, stopsDone: 12, packagesTotal: 39, packagesDone: 14, onTimeRate: 94, status: 'NEED_RESCUE', kitchenHandover: true }
      ]));
    }

    if (!localStorage.getItem(KEYS.RANTANG)) {
      localStorage.setItem(KEYS.RANTANG, JSON.stringify([
        { id: 'RNT-01', customerId: 'CUST-JKT-0842', customerName: 'Ibu Ratna Kumala', outstanding: 2, deposit: 300000, status: 'NORMAL', lastReturn: '26 Des 2026' },
        { id: 'RNT-02', customerId: 'CUST-JKT-0901', customerName: 'Bapak Hendra Wijaya', outstanding: 3, deposit: 150000, status: 'OVERDUE_SWITCH_THINWALL', lastReturn: '22 Des 2026' },
        { id: 'RNT-03', customerId: 'CUST-TNG-0774', customerName: 'Ibu Liana Tanoto', outstanding: 1, deposit: 150000, status: 'PICKUP_FINAL_SCHEDULED', lastReturn: '25 Des 2026' }
      ]));
    }

    if (!localStorage.getItem(KEYS.AUDIT)) {
      localStorage.setItem(KEYS.AUDIT, JSON.stringify([
        { id: 'LOG-001', actor: 'Elisabeth (Owner)', role: 'owner', action: 'UPDATE_HOLIDAY', target: 'menu_calendar', detail: 'Menambahkan libur nasional 2026-12-25 & 2027-01-01', timestamp: '25 Des 2026, 09:10:00 WIB' },
        { id: 'LOG-002', actor: 'Admin Diana', role: 'admin', action: 'APPROVE_REVIEW', target: 'REV-001', detail: 'ACC review Ibu Sarah Amelia untuk tayang di Website (tersensor)', timestamp: '25 Des 2026, 15:22:14 WIB' }
      ]));
    }
  }

  function get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    localStorage.setItem(KEYS.PING, String(Date.now()));
  }

  function appendAudit(actor, role, action, target, detail) {
    const logs = get(KEYS.AUDIT, []);
    logs.unshift({
      id: 'LOG-' + String(Date.now()).slice(-6),
      actor: actor || 'Sistem',
      role: role || 'system',
      action,
      target,
      detail,
      timestamp: nowWIB()
    });
    set(KEYS.AUDIT, logs.slice(0, 200));
  }

  function getKitchenManifest() {
    const customers = get(KEYS.CUSTOMERS, []).filter(c => c.status === 'active' || c.status === 'trial');
    const summary = {
      totalCustomers: customers.length,
      totalPackages: 0,
      reguler: 0,
      nonPedasBalita: 0,
      noBeef: 0,
      noSeafood: 0,
      gerdMedical: 0,
      sambalSeparated: 0,
      rantangCount: 0,
      disposableCount: 0
    };
    customers.forEach(c => {
      const qty = Number(c.packageCount || 1);
      summary.totalPackages += qty;
      if (c.containerType === 'rantang') summary.rantangCount += qty;
      else summary.disposableCount += qty;

      const p = c.preferences || {};
      if (p.spiceLevel === 'non-pedas-balita') summary.nonPedasBalita += qty;
      else summary.reguler += qty;
      if (p.sambalSeparated) summary.sambalSeparated += qty;
      if ((p.meatRestrictions || []).includes('no-beef')) summary.noBeef += qty;
      if ((p.meatRestrictions || []).includes('no-seafood')) summary.noSeafood += qty;
      if ((p.healthDiet || []).length > 0) summary.gerdMedical += qty;
    });
    return summary;
  }

  seedIfEmpty();

  global.EKStore = {
    KEYS,
    SERVICE_AREAS,
    REVIEW_TAGS,
    DEFAULT_MENUS,
    get,
    set,
    appendAudit,
    getKitchenManifest,
    maskPhone,
    censorName,
    formatRupiah,
    nowWIB,
    resetDemoData: function () {
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
      seedIfEmpty();
      location.reload();
    }
  };
})(window);
