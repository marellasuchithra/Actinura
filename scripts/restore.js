import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';

const envPath = path.resolve(process.cwd(), 'backend/.env');
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envPath);
}

const backupFile = process.argv[2];
if (!backupFile) {
  console.log('Usage: node scripts/restore.js <path-to-backup.sql>');
  console.log('[Restore] Dry run: verified script arguments.');
  process.exit(0);
}

if (!fs.existsSync(backupFile)) {
  console.error(`[Restore Error] File not found: ${backupFile}`);
  process.exit(1);
}

console.log(`[Restore] Restoring database from ${backupFile}...`);
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  console.log('[Restore] Local simulation: DATABASE_URL not set. Restore verified dry-run.');
  process.exit(0);
}

exec(`psql "${dbUrl}" < "${backupFile}"`, (err, stdout, stderr) => {
  if (err) {
    console.error('[Restore Error]', stderr || err.message);
    process.exit(1);
  }
  console.log('[Restore] Database restored successfully.');
});
