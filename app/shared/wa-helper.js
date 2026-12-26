(function (global) {
  'use strict';

  function getWaAdmin() {
    const settings = global.EKStore ? global.EKStore.get(global.EKStore.KEYS.SETTINGS, {}) : {};
    return settings.waAdmin || '6281234567890';
  }

  function buildUrl(text, phone) {
    const target = phone || getWaAdmin();
    return 'https://wa.me/' + target + '?text=' + encodeURIComponent(text);
  }

  function formatPodMessage(pod) {
    return [
      "BUKTI PENGANTARAN ELISABETH'S KITCHEN",
      '=====================================',
      'Pelanggan : ' + pod.customerName,
      'Alamat    : ' + pod.address,
      'Paket     : ' + pod.packageCount + ' (' + pod.packagingType + ')',
      'Status    : ' + pod.status,
      'Waktu     : ' + pod.timestamp,
      'Koordinat : ' + pod.coordinates
    ].join('\n');
  }

  function formatReferralMessage(code) {
    return "Halo! Saya berlangganan masakan rumahan tanpa MSG dari Elisabeth's Kitchen. Gunakan kode referral " +
      code + ' untuk mendapatkan diskon Rp 75.000 di langganan pertama Anda: https://elisabethskitchen.com';
  }

  function buildGoogleMapsMarathon(stops) {
    if (!stops || !stops.length) return 'https://www.google.com/maps';
    const batch = stops.slice(0, 10);
    const dest = batch[batch.length - 1];
    const waypoints = batch.slice(0, -1).map(s => `${s.coordinates.lat},${s.coordinates.lng}`).join('|');
    const destCoord = `${dest.coordinates.lat},${dest.coordinates.lng}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destCoord)}${waypoints ? '&waypoints=' + encodeURIComponent(waypoints) : ''}&travelmode=driving`;
  }

  global.EKWa = {
    buildUrl,
    formatPodMessage,
    formatReferralMessage,
    buildGoogleMapsMarathon
  };
})(window);
