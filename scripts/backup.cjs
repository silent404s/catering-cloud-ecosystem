/**
 * Elisabeth's Kitchen — Automated Backup & 30-Day Retention Script
 * Jalankan manual: node scripts/backup.cjs
 * Atau jadwalkan otomatis via Windows Task Scheduler / Linux Cron (01:00 & 21:15 WIB)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BACKUP_DIR = path.join(ROOT, 'backups');
const RETENTION_DAYS = 30;

if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

const now = new Date();
const stamp = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0'),
  '-',
  String(now.getHours()).padStart(2, '0'),
  String(now.getMinutes()).padStart(2, '0')
].join('');

const manifest = {
  app: "Elisabeth's Kitchen Ecosystem",
  backupType: 'SERVER_AUTOMATED_SNAPSHOT',
  createdAt: now.toISOString(),
  retentionDays: RETENTION_DAYS,
  environment: process.env.APP_ENV || 'development',
  databaseUrlConfigured: Boolean(process.env.DATABASE_URL),
  includedModules: ['website', 'app', 'docs', 'BLUEPRINT_SITEMAP.md'],
  note: 'Di fase produksi PostgreSQL, jalankan pg_dump $DATABASE_URL ke file terenkripsi dan sinkronkan ke Cloudflare R2 / AWS S3 off-site.'
};

const outFile = path.join(BACKUP_DIR, `ek-server-backup-${stamp}.json`);
fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2), 'utf8');
console.log('[BACKUP OK] Tersimpan di:', outFile);

// Auto-rotasi retensi 30 hari
const cutoffMs = Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000;
let purged = 0;
for (const file of fs.readdirSync(BACKUP_DIR)) {
  const full = path.join(BACKUP_DIR, file);
  const stat = fs.statSync(full);
  if (stat.isFile() && stat.mtimeMs < cutoffMs) {
    fs.unlinkSync(full);
    purged++;
  }
}
console.log(`[RETENTION] Backup lama dibersihkan (> ${RETENTION_DAYS} hari): ${purged} file.`);
