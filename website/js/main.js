(function () {
  'use strict';

  const WA_ADMIN = '6281234567890';

  const SERVICE_AREAS = {
    'Jakarta Utara': [
      'Pantai Indah Kapuk 1 (PIK 1 / Golf Island / Ebony Island)',
      'Kelapa Gading', 'Sunter', 'Pluit', 'Penjaringan', 'Muara Karang',
      'Tanjung Priok', 'Koja', 'Pademangan', 'Ancol'
    ],
    'Jakarta Barat': [
      'Puri Indah', 'Kembangan', 'Kebon Jeruk', 'Meruya', 'Grogol Petamburan',
      'Tanjung Duren', 'Tomang', 'Cengkareng', 'Kalideres', 'Green Garden',
      'Taman Palem', 'Daan Mogot'
    ],
    'Jakarta Timur': [
      'Cakung', 'Rawamangun', 'Pulomas', 'Pulo Gadung', 'Duren Sawit',
      'Pondok Kelapa', 'Cipinang', 'Jatinegara', 'Matraman', 'Kramat Jati', 'Klender'
    ],
    'Jakarta Pusat': [
      'Menteng', 'Cikini', 'Gambir', 'Tanah Abang', 'Thamrin',
      'Senen', 'Kemayoran', 'Sawah Besar', 'Cempaka Putih', 'Johar Baru'
    ],
    'Jakarta Selatan': [
      'Kebayoran Baru', 'Senopati', 'Dharmawangsa', 'Gandaria', 'Pondok Indah',
      'Cilandak', 'Kemang', 'Tebet', 'Kuningan', 'Setiabudi',
      'Pancoran', 'Pasar Minggu', 'Jagakarsa'
    ],
    'Tangerang Kota': [
      'Tangerang City', 'Karawaci', 'Modernland', 'Cipondoh', 'Banjar Wijaya',
      'Poris', 'Batuceper', 'Ciledug', 'Larangan', 'Karangtengah', 'Neglasari', 'Jatiuwung'
    ],
    'Tangerang Selatan (Tangsel)': [
      'BSD City', 'Serpong', 'Serpong Utara', 'Alam Sutera', 'Bintaro Jaya (Sektor 1-9)',
      'Pondok Aren', 'Ciputat', 'Ciputat Timur', 'Pamulang', 'Setu'
    ],
    'Kabupaten Tangerang': [
      'Pantai Indah Kapuk 2 (PIK 2 / Kosambi / Teluknaga / Pasir Putih)',
      'Gading Serpong', 'Kelapa Dua', 'Lippo Karawaci Barat', 'Curug',
      'Legok', 'Cisauk', 'Pagedangan', 'Cikupa (Citra Raya)', 'Pasar Kemis', 'Suvarna Sutera'
    ]
  };

  const PACKAGE_PRICES = {
    1: { name: 'Paket Personal (1 Orang)', price: 1150000 },
    2: { name: 'Paket 2 Orang (2 Menu)', price: 1650000 },
    3: { name: 'Paket 3 Orang (3 Menu)', price: 2100000 },
    4: { name: 'Paket 4 Orang (4 Menu Favorit)', price: 2500000 }
  };

  const DEFAULT_MENUS = [
    { main: 'Ayam Goreng Lengkuas', side: 'Tahu Tempe Bacem', veg: 'Sayur Asem Jakarta', soup: 'Sup Jagung Manis', kidSafe: true },
    { main: 'Empal Gepuk Daging', side: 'Perkedel Kentang', veg: 'Tumis Buncis Wortel', soup: 'Soto Ayam Bening', kidSafe: true },
    { main: 'Ikan Gurame Asam Manis', side: 'Bakwan Jagung', veg: 'Capcay Kuah Bening', soup: 'Sup Kimlo Rumahan', kidSafe: true },
    { main: 'Ayam Bakar Madu', side: 'Telur Pindang Kecap', veg: 'Tumis Labu Siam', soup: 'Sayur Bayam Bening', kidSafe: true },
    { main: 'Semur Daging Kentang', side: 'Tahu Isi Sayur', veg: 'Cah Brokoli Jamur', soup: 'Sup Makaroni Ayam', kidSafe: true },
    { main: 'Soto Betawi Susu', side: 'Emping & Perkedel', veg: 'Acar Kuning Segar', soup: 'Kaldu Sapi Gurih', kidSafe: true },
    { main: 'Ayam Woku Daun Kemangi', side: 'Tempe Mendoan', veg: 'Tumis Kangkung Bawang', soup: 'Sup Oyong Soun', kidSafe: false },
    { main: 'Bistik Sapi Rumahan', side: 'Sosis Kentang Mentega', veg: 'Setup Buncis Wortel', soup: 'Sup Krim Jagung', kidSafe: true },
    { main: 'Ikan Salmon Teriyaki', side: 'Tamagoyaki Lembut', veg: 'Tumis Pokcoy Bawang', soup: 'Sup Miso Tahu', kidSafe: true },
    { main: 'Opor Ayam Kampung', side: 'Telur Balado Pisah', veg: 'Sambal Goreng Labu', soup: 'Sayur Lodeh Gurih', kidSafe: true }
  ];

  const DEFAULT_REVIEWS = [
    {
      customerName: 'Ibu Sarah Amelia',
      since: 'Maret 2025',
      rating: 5,
      comment: 'Ayam Goreng Lengkuas selalu jadi favorit di rumah. Anak saya yang biasanya susah makan jadi lahap, porsi pas dan bumbu meresap.',
      menu: 'Ayam Goreng Lengkuas + Sayur Asem + Sup Jagung Manis',
      date: '24 Desember 2026',
      status: 'ACC'
    },
    {
      customerName: 'Bapak Hendra Wijaya',
      since: 'Juli 2025',
      rating: 5,
      comment: 'Sangat terbantu karena sambal dipisah dan non-pedas untuk balita benar-benar konsisten. Rantang stainless juga selalu bersih dan rapi.',
      menu: 'Empal Gepuk + Tumis Buncis + Soto Ayam Bening',
      date: '22 Desember 2026',
      status: 'ACC'
    },
    {
      customerName: 'Ibu Ratna Kumala',
      since: 'Januari 2025',
      rating: 5,
      comment: 'Pengantaran ke apartemen Kemang selalu tepat waktu sebelum jam makan siang, lengkap dengan foto bukti titip di drop-box lobby.',
      menu: 'Ikan Gurame Asam Manis + Capcay + Sup Kimlo',
      date: '19 Desember 2026',
      status: 'ACC'
    }
  ];

  function formatRupiah(num) {
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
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
    const censoredFirst = first.length <= 2
      ? first[0] + '*'
      : first[0] + '***' + first[first.length - 1];
    const censoredLast = last ? ' ' + last[0].toUpperCase() + '.' : '';
    return prefix + censoredFirst + censoredLast;
  }

  // 0. Marketing Pixels (Meta / Facebook Pixel, GA4, GTM, TikTok) & UTM Attribution
  let MKT_CFG = { enabled: true, appendUtmToWa: true, events: { pageView: true, viewContent: true, calculateSavings: true, lead: true } };
  let UTM_DATA = {};

  function initMarketingPixels() {
    try {
      const saved = JSON.parse(localStorage.getItem('ek_marketing_settings') || 'null');
      if (saved) MKT_CFG = saved;
    } catch (_) {}

    const params = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid', 'gclid'].forEach(k => {
      if (params.get(k)) UTM_DATA[k] = params.get(k);
    });
    if (Object.keys(UTM_DATA).length) {
      sessionStorage.setItem('ek_utm_attribution', JSON.stringify(UTM_DATA));
    } else {
      try { UTM_DATA = JSON.parse(sessionStorage.getItem('ek_utm_attribution') || '{}'); } catch (_) {}
    }

    if (!MKT_CFG.enabled) return;

    if (MKT_CFG.metaDomainVerify) {
      const meta = document.createElement('meta');
      meta.name = 'facebook-domain-verification';
      meta.content = MKT_CFG.metaDomainVerify;
      document.head.appendChild(meta);
    }

    if (MKT_CFG.metaPixelId && !window.fbq) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', MKT_CFG.metaPixelId);
      if (MKT_CFG.events?.pageView !== false) window.fbq('track', 'PageView');
    }

    if (MKT_CFG.ga4Id && !window.gtag) {
      const gs = document.createElement('script');
      gs.async = true;
      gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MKT_CFG.ga4Id);
      document.head.appendChild(gs);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', MKT_CFG.ga4Id);
      if (MKT_CFG.googleAdsId) window.gtag('config', MKT_CFG.googleAdsId.split('/')[0]);
    }

    if (MKT_CFG.gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(MKT_CFG.gtmId);
      document.head.appendChild(s);
    }

    if (MKT_CFG.tiktokPixelId && !window.ttq) {
      const ts = document.createElement('script');
      ts.async = true;
      ts.src = 'https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=' + encodeURIComponent(MKT_CFG.tiktokPixelId);
      document.head.appendChild(ts);
    }

    document.querySelectorAll('.wa-float').forEach(a => {
      a.addEventListener('click', () => trackAdsEvent('Lead', 'Klik Floating WA Button', 0));
    });
  }

  function trackAdsEvent(eventName, detail, value) {
    if (!MKT_CFG.enabled) return;
    if (window.fbq) {
      window.fbq('track', eventName, { content_name: detail, value: value || 0, currency: 'IDR' });
    }
    if (window.gtag) {
      window.gtag('event', eventName === 'Lead' ? 'generate_lead' : eventName.toLowerCase(), { event_label: detail, value: value || 0, currency: 'IDR' });
    }
    try {
      const logs = JSON.parse(localStorage.getItem('ek_ads_leads_log') || '[]');
      logs.unshift({
        id: 'EVT-' + String(Date.now()).slice(-4),
        event: eventName,
        channel: [MKT_CFG.metaPixelId ? 'Meta Pixel' : '', MKT_CFG.ga4Id ? 'GA4' : '', MKT_CFG.tiktokPixelId ? 'TikTok' : ''].filter(Boolean).join(' + ') || 'Local Tracker',
        utmSource: UTM_DATA.utm_source || (UTM_DATA.fbclid ? 'facebook' : 'direct'),
        utmCampaign: UTM_DATA.utm_campaign || '-',
        detail,
        value: value || 0,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB'
      });
      localStorage.setItem('ek_ads_leads_log', JSON.stringify(logs.slice(0, 50)));
    } catch (_) {}
  }

  // 1. Slow Crossfade Hero Photographs (Signature Motion)
  function initHeroCrossfade() {
    const photos = document.querySelectorAll('.hero-photo');
    if (photos.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let current = 0;
    let timer = null;

    function nextPhoto() {
      photos[current].classList.remove('is-active');
      current = (current + 1) % photos.length;
      photos[current].classList.add('is-active');
    }

    function start() {
      if (!timer) timer = setInterval(nextPhoto, 5600);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    document.addEventListener('visibilitychange', () => {
      document.hidden ? stop() : start();
    });
    start();
  }

  // 2. Scroll Reveal Motion Layer
  function initReveal() {
    document.documentElement.classList.add('js-ready');
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 140px 0px' });

    items.forEach((el, i) => {
      el.dataset.delay = String((i % 4) * 60);
      observer.observe(el);
    });

    const revealVisible = () => {
      const vh = window.innerHeight || 800;
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 120) el.classList.add('is-visible');
      });
    };
    window.addEventListener('scroll', revealVisible, { passive: true });
    setTimeout(revealVisible, 150);
  }

  // 3. Interactive Savings Calculator (The Live Thing)
  function initCalculator() {
    const pills = document.querySelectorAll('.calc-pill');
    const spendInput = document.getElementById('calc-daily-spend');
    const spendLabel = document.getElementById('calc-spend-label');
    const selfCostEl = document.getElementById('calc-self-cost');
    const subCostEl = document.getElementById('calc-sub-cost');
    const savingEl = document.getElementById('calc-saving-amount');
    const pkgNameEl = document.getElementById('calc-pkg-name');
    const ctaBtn = document.getElementById('calc-apply-btn');
    if (!pills.length || !spendInput) return;

    let people = 3;

    function update() {
      const perPersonDaily = Number(spendInput.value);
      const monthlySelf = perPersonDaily * people * 20;
      const pkg = PACKAGE_PRICES[people];
      const saving = monthlySelf - pkg.price;

      spendLabel.textContent = formatRupiah(perPersonDaily) + ' / orang / hari';
      selfCostEl.textContent = formatRupiah(monthlySelf);
      subCostEl.textContent = formatRupiah(pkg.price);
      pkgNameEl.textContent = pkg.name;

      if (saving > 0) {
        savingEl.textContent = 'Hemat ' + formatRupiah(saving) + ' / bulan';
      } else {
        savingEl.textContent = 'Hemat 35+ jam belanja & masak / bulan';
      }

      if (ctaBtn) {
        ctaBtn.dataset.pkg = pkg.name;
        ctaBtn.dataset.people = String(people);
      }
    }

    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        pills.forEach(p => { p.classList.remove('is-active'); p.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        people = Number(btn.dataset.people);
        update();
      });
    });

    spendInput.addEventListener('input', update);

      if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
          trackAdsEvent('CalculateSavings', 'Kalkulator Hemat: ' + ctaBtn.dataset.pkg, PACKAGE_PRICES[people]?.price || 0);
          const pkgSelect = document.getElementById('inq-paket');
          const peopleInput = document.getElementById('inq-jumlah');
          if (pkgSelect) pkgSelect.value = ctaBtn.dataset.pkg;
          if (peopleInput) peopleInput.value = ctaBtn.dataset.people;
          const contact = document.getElementById('kontak');
          if (contact) contact.scrollIntoView({ behavior: 'smooth' });
        });
      }

    update();
  }

  // 4. Full Monthly Calendar (Default Libur Sabtu & Minggu + Custom Holidays)
  function initCalendar() {
    const grid = document.getElementById('calendar-grid');
    const monthTitle = document.getElementById('calendar-month-title');
    const detailDate = document.getElementById('menu-detail-date');
    const detailMain = document.getElementById('menu-detail-main');
    const detailItems = document.getElementById('menu-detail-items');
    const detailBadge = document.getElementById('menu-detail-badge');
    const nextBtn = document.getElementById('btn-next-month');
    const currBtn = document.getElementById('btn-curr-month');
    if (!grid) return;

    let storedCal = null;
    try {
      storedCal = JSON.parse(localStorage.getItem('catering_menu_calendar') || 'null');
    } catch (_) {}

    const publishNext = storedCal && storedCal.publishNextMonth === true;
    const customHolidays = (storedCal && Array.isArray(storedCal.customHolidays))
      ? storedCal.customHolidays
      : ['2026-12-25'];

    if (nextBtn) {
      nextBtn.disabled = !publishNext;
      nextBtn.textContent = publishNext ? 'Bulan Depan' : 'Bulan Depan (Terkunci)';
    }

    const baseDate = new Date(2026, 11, 1); // Desember 2026
    let offsetMonth = 0;

    function renderMonth() {
      const viewDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + offsetMonth, 1);
      const year = viewDate.getFullYear();
      const month = viewDate.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const firstDow = (viewDate.getDay() + 6) % 7; // Senin = 0

      const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
      if (monthTitle) monthTitle.textContent = monthNames[month] + ' ' + year;

      grid.innerHTML = '';
      ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].forEach(d => {
        const th = document.createElement('div');
        th.className = 'cal-dow';
        th.textContent = d;
        grid.appendChild(th);
      });

      for (let i = 0; i < firstDow; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-cell is-empty';
        empty.setAttribute('aria-hidden', 'true');
        grid.appendChild(empty);
      }

      let activeIdx = 0;
      let firstActiveCell = null;

      for (let day = 1; day <= daysInMonth; day++) {
        const dt = new Date(year, month, day);
        const dow = dt.getDay(); // 0 = Min, 6 = Sab
        const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isWeekend = dow === 0 || dow === 6;
        const isCustomOff = customHolidays.includes(iso);
        const isOff = isWeekend || isCustomOff;

        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'cal-cell' + (isOff ? ' is-off' : '');

        if (isOff) {
          cell.disabled = true;
          cell.innerHTML = `<span class="cal-day">${day}</span><span class="cal-sub">${isCustomOff ? 'Libur Nasional / Dapur' : 'Libur Sabtu–Minggu'}</span>`;
        } else {
          const override = storedCal && storedCal.days && storedCal.days[iso];
          const m = override || DEFAULT_MENUS[activeIdx % DEFAULT_MENUS.length];
          activeIdx++;
          cell.innerHTML = `
            <div>
              <span class="cal-day">${day}</span>
              <div class="cal-main">${m.main}</div>
            </div>
            <span class="cal-badge">${m.kidSafe ? 'Ramah Balita' : 'Sambal Pisah'}</span>
          `;
          cell.addEventListener('click', () => {
            grid.querySelectorAll('.cal-cell.is-selected').forEach(c => c.classList.remove('is-selected'));
            cell.classList.add('is-selected');
            detailDate.textContent = `${day} ${monthNames[month]} ${year}`;
            detailMain.textContent = m.main;
            detailItems.textContent = `Lauk Pendamping: ${m.side} · Sayur: ${m.veg} · Sup: ${m.soup}`;
            detailBadge.textContent = m.kidSafe
              ? 'Tersedia versi Non-Pedas Balita & garansi ganti menu.'
              : 'Sambal dikemas terpisah (cup 25ml) & tersedia versi Non-Pedas.';
          });
          if (!firstActiveCell) firstActiveCell = cell;
        }
        grid.appendChild(cell);
      }

      if (firstActiveCell) firstActiveCell.click();
    }

    if (currBtn) {
      currBtn.addEventListener('click', () => {
        offsetMonth = 0;
        currBtn.classList.add('is-active');
        if (nextBtn) nextBtn.classList.remove('is-active');
        renderMonth();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (!publishNext) return;
        offsetMonth = 1;
        nextBtn.classList.add('is-active');
        if (currBtn) currBtn.classList.remove('is-active');
        renderMonth();
      });
    }

    renderMonth();
  }

  // 5. Testimonials Auto-Sync (Approved Reviews with Name Censoring)
  function initTestimonials() {
    const container = document.getElementById('testimonials-list');
    if (!container) return;

    let approved = [];
    try {
      const stored = JSON.parse(localStorage.getItem('ek_reviews_db') || '[]');
      approved = stored.filter(r => r.status === 'ACC');
    } catch (_) {}

    const list = approved.length > 0 ? approved.slice(0, 3) : DEFAULT_REVIEWS;
    container.innerHTML = '';

    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'paper-slip';
      card.innerHTML = `
        <div class="slip-rating">${item.rating} dari 5 bintang</div>
        <blockquote class="slip-quote">"${item.comment}"</blockquote>
        <div class="slip-author">${censorName(item.customerName)}</div>
        <div class="slip-meta">Berlangganan sejak ${item.since || '2025'}</div>
        <div class="slip-meta">Menu: ${item.menu}</div>
        <div class="slip-meta">${item.date}</div>
      `;
      container.appendChild(card);
    });
  }

  // 6. Cascading Dropdown & Auto WhatsApp Form
  function initInquiryForm() {
    const citySelect = document.getElementById('inq-kota');
    const areaSelect = document.getElementById('inq-daerah');
    const form = document.getElementById('inquiry-form');
    if (!citySelect || !areaSelect || !form) return;

    Object.keys(SERVICE_AREAS).forEach(city => {
      const opt = document.createElement('option');
      opt.value = city;
      opt.textContent = city;
      citySelect.appendChild(opt);
    });

    citySelect.addEventListener('change', () => {
      const areas = SERVICE_AREAS[citySelect.value] || [];
      areaSelect.innerHTML = '<option value="">Pilih Kecamatan / Kawasan</option>';
      areas.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a;
        opt.textContent = a;
        areaSelect.appendChild(opt);
      });
      areaSelect.disabled = areas.length === 0;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('inq-nama').value.trim();
      const hp = document.getElementById('inq-hp').value.trim();
      const kota = citySelect.value.trim();
      const daerah = areaSelect.value.trim();
      const lokasi = document.getElementById('inq-lokasi').value.trim();
      const paket = document.getElementById('inq-paket').value.trim();
      const jumlah = document.getElementById('inq-jumlah').value.trim();
      const pesan = document.getElementById('inq-pesan').value.trim();

      if (!nama || !hp || !kota || !daerah) return;

      const lines = [
        'INQUIRY PELANGGAN BARU',
        '========================',
        '',
        `Nama     : ${nama}`,
        `No. HP   : ${hp}`,
        `Wilayah  : ${kota} — ${daerah}`
      ];
      if (lokasi) lines.push(`Lokasi   : ${lokasi}`);
      if (paket) lines.push(`Paket    : ${paket}`);
      if (jumlah) lines.push(`Jumlah   : ${jumlah} orang`);
      if (pesan) {
        lines.push('', 'Pesan:', pesan);
      }
      if (MKT_CFG.appendUtmToWa && (UTM_DATA.utm_source || UTM_DATA.utm_campaign)) {
        lines.push(`Sumber   : ${UTM_DATA.utm_source || 'ads'} / ${UTM_DATA.utm_campaign || '-'}`);
      }
      lines.push('', '========================', 'Dikirim dari website elisabethskitchen.com');

      trackAdsEvent('Lead', `Inquiry WA — ${paket || 'Umum'} (${kota})`, 0);
      const waUrl = `https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMarketingPixels();
    initHeroCrossfade();
    initReveal();
    initCalculator();
    initCalendar();
    initTestimonials();
    initInquiryForm();
  });
})();
