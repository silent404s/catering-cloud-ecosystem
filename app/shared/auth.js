(function (global) {
  'use strict';

  const ROLE_HOME = {
    pelanggan: '/app/pelanggan/',
    kurir: '/app/kurir/',
    dapur: '/app/dapur/',
    admin: '/app/admin/',
    owner: '/app/owner/'
  };

  function getSession() {
    return global.EKStore.get(global.EKStore.KEYS.SESSION, null);
  }

  function loginAsRole(role) {
    const users = global.EKStore.get(global.EKStore.KEYS.USERS, []);
    const user = users.find(u => u.role === role && u.active) || users[0];
    if (!user) return null;
    global.EKStore.set(global.EKStore.KEYS.SESSION, user);
    global.EKStore.appendAudit(user.name, user.role, 'LOGIN', user.id, 'Masuk ke mode ' + user.role);
    return user;
  }

  function logout() {
    const s = getSession();
    if (s) global.EKStore.appendAudit(s.name, s.role, 'LOGOUT', s.id, 'Keluar dari sesi');
    localStorage.removeItem(global.EKStore.KEYS.SESSION);
    window.location.href = '/app/login';
  }

  function requireRole(allowedRoles) {
    const session = getSession();
    if (!session) {
      window.location.href = '/app/login';
      return null;
    }
    const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    // Owner inherits Admin & Dapur access per blueprint
    const effectiveAllowed = allowed.slice();
    if (effectiveAllowed.includes('admin') || effectiveAllowed.includes('dapur')) {
      if (!effectiveAllowed.includes('owner')) effectiveAllowed.push('owner');
    }
    if (!effectiveAllowed.includes(session.role)) {
      window.location.href = ROLE_HOME[session.role] || '/app/login';
      return null;
    }
    return session;
  }

  function bindShell(session, pageTitle) {
    const userEl = document.getElementById('shell-user-name');
    const roleEl = document.getElementById('shell-user-role');
    const clockEl = document.getElementById('shell-clock');
    const logoutBtn = document.getElementById('btn-logout');

    if (userEl && session) userEl.textContent = session.name;
    if (roleEl && session) roleEl.textContent = session.role.toUpperCase();
    if (pageTitle) document.title = pageTitle + " — Elisabeth's Kitchen";
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    if (clockEl) {
      const tick = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
      };
      tick();
      setInterval(tick, 30000);
    }
  }

  global.EKAuth = {
    ROLE_HOME,
    getSession,
    loginAsRole,
    logout,
    requireRole,
    bindShell
  };
})(window);
