(function (global) {
  'use strict';

  const MENUS = {
    pelanggan: [
      { href: '/app/pelanggan/', label: 'Dashboard' },
      { href: '/app/pelanggan/kalender-cuti', label: 'Kalender & Cuti' },
      { href: '/app/pelanggan/preferensi', label: 'Preferensi & Alergi' },
      { href: '/app/pelanggan/pin-alamat', label: 'Pin Alamat Pagar' },
      { href: '/app/pelanggan/review', label: 'Review Harian' },
      { href: '/app/pelanggan/chat', label: 'Chat Admin CS' },
      { href: '/app/pelanggan/invoice', label: 'Invoice & Bayar' },
      { href: '/app/pelanggan/lacak', label: 'Lacak Pengiriman' },
      { href: '/app/pelanggan/akun', label: 'Referral & Akun' }
    ],
    dapur: [
      { href: '/app/dapur/', label: 'Kitchen Manifest' },
      { href: '/app/dapur/cetak-label', label: 'Cetak Label 80mm' },
      { href: '/app/dapur/serah-terima', label: 'Serah Terima Kurir' },
      { href: '/app/dapur/terima-rantang', label: 'Terima Rantang' }
    ],
    kurir: [
      { href: '/app/kurir/', label: 'Dashboard Shift' },
      { href: '/app/kurir/marathon', label: 'Mode Marathon' },
      { href: '/app/kurir/pod', label: 'Antar & Foto POD' },
      { href: '/app/kurir/rekap-wadah', label: 'Rekap Wadah' }
    ],
    admin: [
      { href: '/app/admin/', label: 'Dashboard CS' },
      { href: '/app/admin/chat', label: 'Live Chat (4 Admin)' },
      { href: '/app/admin/kelola-customer', label: 'Kelola Customer' },
      { href: '/app/admin/kalender-menu', label: 'Kalender & Libur' },
      { href: '/app/admin/review', label: 'Moderasi Review' },
      { href: '/app/admin/report-kurir', label: 'Report Kurir' },
      { href: '/app/admin/voucher', label: 'Voucher & Promo' }
    ],
    owner: [
      { href: '/app/owner/', label: 'Dashboard Bisnis' },
      { href: '/app/owner/data-pelanggan', label: 'Master Pelanggan' },
      { href: '/app/owner/keuangan', label: 'Keuangan & Deposit' },
      { href: '/app/owner/staff-kurir', label: 'Staff, Dapur & Kurir' },
      { href: '/app/owner/audit-rantang', label: 'Audit Rantang' },
      { href: '/app/owner/audit-log', label: 'Audit Log Keamanan' },
      { href: '/app/owner/pengaturan', label: 'Pengaturan Sistem' },
      { href: '/app/admin/', label: '→ Masuk Mode Admin CS' },
      { href: '/app/dapur/', label: '→ Masuk Mode Dapur' }
    ]
  };

  const BOTTOM_NAV = {
    pelanggan: [
      { href: '/app/pelanggan/', label: 'Beranda' },
      { href: '/app/pelanggan/kalender-cuti', label: 'Menu & Cuti' },
      { href: '/app/pelanggan/lacak', label: 'Lacak' },
      { href: '/app/pelanggan/chat', label: 'Chat CS' },
      { href: '/app/pelanggan/akun', label: 'Akun' }
    ],
    kurir: [
      { href: '/app/kurir/', label: 'Shift' },
      { href: '/app/kurir/marathon', label: 'Marathon' },
      { href: '/app/kurir/pod', label: 'Foto POD' },
      { href: '/app/kurir/rekap-wadah', label: 'Wadah' }
    ],
    dapur: [
      { href: '/app/dapur/', label: 'Manifest' },
      { href: '/app/dapur/cetak-label', label: 'Label 80mm' },
      { href: '/app/dapur/serah-terima', label: 'Kurir' },
      { href: '/app/dapur/terima-rantang', label: 'Rantang' }
    ],
    admin: [
      { href: '/app/admin/', label: 'Tugas' },
      { href: '/app/admin/chat', label: 'Chat' },
      { href: '/app/admin/kelola-customer', label: 'Customer' },
      { href: '/app/admin/review', label: 'Review' },
      { href: '/app/admin/report-kurir', label: 'Kurir' }
    ],
    owner: [
      { href: '/app/owner/', label: 'Bisnis' },
      { href: '/app/owner/keuangan', label: 'Keuangan' },
      { href: '/app/owner/audit-rantang', label: 'Rantang' },
      { href: '/app/owner/pengaturan', label: 'Pixel & Set' }
    ]
  };

  function isActivePath(pathNow, href) {
    const cleanHref = href.replace(/\.html$/, '');
    return pathNow === cleanHref || (cleanHref.endsWith('/') && pathNow + '/' === cleanHref);
  }

  function mount(roleKey, pageTitle) {
    const session = global.EKAuth.requireRole(roleKey);
    if (!session) return null;

    const sidebarEl = document.getElementById('app-sidebar');
    const topbarEl = document.getElementById('app-topbar');
    const shellEl = document.querySelector('.app-shell');
    const pathNow = window.location.pathname.replace(/\.html$/, '');

    if (shellEl && !document.getElementById('mobile-bar')) {
      const mbar = document.createElement('div');
      mbar.id = 'mobile-bar';
      mbar.className = 'mobile-bar no-print';
      mbar.innerHTML = `
        <a href="/" class="mobile-bar-brand">Elisabeth's Kitchen</a>
        <button type="button" id="mobile-menu-toggle" class="mobile-menu-btn" aria-expanded="false">Menu (${session.role.toUpperCase()})</button>
      `;
      shellEl.insertBefore(mbar, shellEl.firstChild);
    }

    if (sidebarEl) {
      const items = MENUS[roleKey] || [];
      const navHtml = items.map(item => {
        const active = isActivePath(pathNow, item.href);
        return `<a href="${item.href}" class="${active ? 'is-active' : ''}">${item.label}</a>`;
      }).join('');

      sidebarEl.innerHTML = `
        <div>
          <a href="/" class="sidebar-brand">Elisabeth's Kitchen</a>
          <span class="sidebar-role-tag" id="shell-user-role">${session.role.toUpperCase()}</span>
          <nav class="sidebar-nav" aria-label="Menu aplikasi">${navHtml}</nav>
        </div>
        <div class="sidebar-footer">
          <div><strong id="shell-user-name">${session.name}</strong></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="/app/login" class="btn btn-secondary btn-sm" style="flex:1;">Ganti Peran</a>
            <button type="button" id="btn-logout" class="btn btn-primary btn-sm" style="flex:1;">Keluar</button>
          </div>
        </div>
      `;

      const toggleBtn = document.getElementById('mobile-menu-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const open = sidebarEl.classList.toggle('is-open');
          toggleBtn.setAttribute('aria-expanded', String(open));
          toggleBtn.textContent = open ? 'Tutup Menu' : `Menu (${session.role.toUpperCase()})`;
        });
      }
    }

    if (shellEl && !document.getElementById('mobile-bottom-nav')) {
      const bItems = BOTTOM_NAV[roleKey] || [];
      const bnav = document.createElement('nav');
      bnav.id = 'mobile-bottom-nav';
      bnav.className = 'mobile-bottom-nav no-print';
      bnav.setAttribute('aria-label', 'Navigasi cepat mobile');
      bnav.innerHTML = bItems.map(item => {
        const active = isActivePath(pathNow, item.href);
        return `<a href="${item.href}" class="${active ? 'is-active' : ''}">${item.label}</a>`;
      }).join('');
      shellEl.appendChild(bnav);
    }

    if (topbarEl) {
      topbarEl.innerHTML = `
        <h1 class="topbar-title">${pageTitle}</h1>
        <div class="topbar-meta">
          <span id="shell-clock">--:-- WIB</span>
          <span>Jakarta & Tangerang</span>
        </div>
      `;
    }

    global.EKAuth.bindShell(session, pageTitle);
    return session;
  }

  global.EKShell = { mount };
})(window);
