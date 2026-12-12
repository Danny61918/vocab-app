/**
 * 進度備份檔：把這個瀏覽器裡所有 `vocab_` 開頭的 localStorage 資料匯出成一個 JSON 檔，
 * 並能在另一個網址／裝置匯入。用途：搬家（例如 GitHub Pages → Firebase Hosting）時，
 * 因為 localStorage 與雲端匿名帳號都綁網址，換網址後原本的進度會看不到。
 *
 * 設計重點：
 *  - 一律用「前綴」收集，不用清單，這樣之後新增的功能資料不會漏掉。
 *  - 不碰 `app_version`：App 啟動時若版本不同會清掉單字快取和關卡進度，
 *    匯入檔不能把舊版本號帶過去，也不能蓋掉目前網站已寫好的版本號。
 *  - 匯入 = 完全取代（先清掉現有 vocab_ 資料再寫入），避免新舊混在一起。
 */

export const BACKUP_FORMAT = 1;
export const BACKUP_APP = 'vocab-app';
const KEY_PREFIX = 'vocab_';

export interface BackupFile {
  app: typeof BACKUP_APP;
  format: number;
  exportedAt: string;
  data: Record<string, string>;
}

function progressKeys(): string[] {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(KEY_PREFIX)) keys.push(k);
  }
  return keys.sort();
}

export function buildBackup(now: Date = new Date()): BackupFile {
  const data: Record<string, string> = {};
  for (const k of progressKeys()) {
    const v = localStorage.getItem(k);
    if (v != null) data[k] = v;
  }
  return { app: BACKUP_APP, format: BACKUP_FORMAT, exportedAt: now.toISOString(), data };
}

/** Parses and validates backup text. Throws an Error with a parent-readable (Chinese) message. */
export function parseBackup(text: string): BackupFile {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error('這不是有效的備份檔（無法讀取內容）');
  }
  const obj = raw as Partial<BackupFile> | null;
  if (!obj || typeof obj !== 'object' || obj.app !== BACKUP_APP || typeof obj.data !== 'object' || obj.data === null) {
    throw new Error('這不是單字島的備份檔');
  }
  if (typeof obj.format !== 'number' || obj.format > BACKUP_FORMAT) {
    throw new Error('備份檔版本比這個網站新，請先更新網站再匯入');
  }
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj.data)) {
    if (!k.startsWith(KEY_PREFIX)) continue; // never let a file write unrelated keys (e.g. app_version)
    if (typeof v !== 'string') throw new Error('備份檔內容格式錯誤');
    data[k] = v;
  }
  if (Object.keys(data).length === 0) {
    throw new Error('備份檔裡沒有任何進度資料');
  }
  return { app: BACKUP_APP, format: obj.format, exportedAt: String(obj.exportedAt ?? ''), data };
}

/** Replaces all current `vocab_` data with the backup's. Returns how many keys were written. */
export function applyBackup(backup: BackupFile): number {
  for (const k of progressKeys()) localStorage.removeItem(k);
  let n = 0;
  for (const [k, v] of Object.entries(backup.data)) {
    localStorage.setItem(k, v);
    n++;
  }
  return n;
}

export function backupFileName(now: Date = new Date()): string {
  const p = (x: number) => String(x).padStart(2, '0');
  return `vocab-app-backup-${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}.json`;
}
