import { describe, expect, it } from 'vitest';
import adventure from '../examAdventure/exam-2026-12-30';
import { EXAM_REVIEW_SETS } from '../examReviewSets';

const all = adventure.islands.flatMap((i) => i.levels);
const questions = all.flatMap((l) => [...(l.boxA?.items ?? []), ...(l.boxB?.items ?? []), ...l.mc]);

describe('大考冒險題目資料', () => {
  it('covers exactly the words of its review set, each in one level', () => {
    const set = EXAM_REVIEW_SETS.find((s) => s.id === adventure.setId)!;
    const ids = all.flatMap((l) => l.wordIds);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort((a, b) => a - b)).toEqual([...set.wordIds].sort((a, b) => a - b));
  });

  it('every question has exactly one blank and a non-empty answer', () => {
    for (const q of questions) {
      expect(q.stem.split('___').length - 1, q.id).toBe(1);
      expect(q.answer.trim(), q.id).not.toBe('');
    }
  });

  it('choice questions list the answer once, with no duplicate options', () => {
    for (const q of questions.filter((q) => q.kind !== 'box')) {
      expect(q.options!.length, q.id).toBe(3);
      expect(new Set(q.options!.map((o) => o.toLowerCase())).size, q.id).toBe(3);
      expect(q.options!.filter((o) => o === q.answer).length, q.id).toBe(1);
    }
  });

  it('each word box has one bank word per sentence and no repeated word', () => {
    for (const l of all) {
      for (const b of [l.boxA, l.boxB]) {
        if (!b) continue;
        expect([...b.bank].sort(), b.id).toEqual(b.items.map((i) => i.answer).sort());
        expect(new Set(b.bank.map((w) => w.toLowerCase())).size, b.id).toBe(b.bank.length);
      }
    }
  });

  it('every word gets at least one choice question, levels stay short (about 5 minutes)', () => {
    for (const l of all) {
      for (const id of l.wordIds) expect(l.mc.some((q) => q.wordId === id), `${l.id} ${id}`).toBe(true);
      expect(l.wordIds.length, l.id).toBeLessThanOrEqual(10);
    }
  });
});
