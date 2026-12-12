import { beforeEach, describe, expect, it } from 'vitest';
import { applyBackup, backupFileName, buildBackup, parseBackup } from '../progressBackup';

beforeEach(() => localStorage.clear());

function seed() {
  localStorage.setItem('vocab_srs_mastery', '{"1":{"box":3}}');
  localStorage.setItem('vocab_app_user_data', '{"coins":120}');
  localStorage.setItem('vocab_skill_progress', '{"G.POSS.their_its":{"correct":2}}');
  localStorage.setItem('app_version', '7.1');
  localStorage.setItem('other_site_key', 'x');
}

describe('進度備份', () => {
  it('exports every vocab_ key and nothing else (no app_version)', () => {
    seed();
    const b = buildBackup(new Date(2026, 11, 12));
    expect(Object.keys(b.data).sort()).toEqual(['vocab_app_user_data', 'vocab_skill_progress', 'vocab_srs_mastery']);
    expect(b.data['vocab_app_user_data']).toBe('{"coins":120}');
  });

  it('round-trips through JSON text into an empty browser, byte for byte', () => {
    seed();
    const text = JSON.stringify(buildBackup());
    const before = { ...buildBackup().data };
    localStorage.clear();
    const n = applyBackup(parseBackup(text));
    expect(n).toBe(3);
    expect(buildBackup().data).toEqual(before);
  });

  it('import replaces existing vocab_ data, keeps app_version and unrelated keys', () => {
    seed();
    const text = JSON.stringify(buildBackup());
    localStorage.clear();
    localStorage.setItem('app_version', '9.9');
    localStorage.setItem('vocab_app_user_data', '{"coins":1}');
    localStorage.setItem('vocab_only_here', 'stale');
    applyBackup(parseBackup(text));
    expect(localStorage.getItem('vocab_app_user_data')).toBe('{"coins":120}');
    expect(localStorage.getItem('vocab_only_here')).toBeNull();
    expect(localStorage.getItem('app_version')).toBe('9.9');
  });

  it('ignores non-vocab_ keys in a file (a file cannot overwrite app_version)', () => {
    const text = JSON.stringify({
      app: 'vocab-app', format: 1, exportedAt: '', data: { app_version: '0.1', vocab_a: '1' },
    });
    const b = parseBackup(text);
    expect(b.data).toEqual({ vocab_a: '1' });
  });

  it('rejects garbage, wrong apps, newer formats, empty and non-string data', () => {
    expect(() => parseBackup('not json')).toThrow();
    expect(() => parseBackup('{"app":"other","format":1,"data":{}}')).toThrow('單字島');
    expect(() => parseBackup('null')).toThrow();
    expect(() => parseBackup('{"app":"vocab-app","format":99,"data":{"vocab_a":"1"}}')).toThrow('更新');
    expect(() => parseBackup('{"app":"vocab-app","format":1,"data":{}}')).toThrow('沒有');
    expect(() => parseBackup('{"app":"vocab-app","format":1,"data":{"vocab_a":5}}')).toThrow();
  });

  it('failed parse leaves existing data untouched (parse happens before apply)', () => {
    seed();
    expect(() => parseBackup('{bad')).toThrow();
    expect(localStorage.getItem('vocab_app_user_data')).toBe('{"coins":120}');
  });

  it('names the file by date', () => {
    expect(backupFileName(new Date(2026, 11, 5))).toBe('vocab-app-backup-20261205.json');
  });
});
