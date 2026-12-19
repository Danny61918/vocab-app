import { describe, expect, it } from 'vitest';
import { EXAM_REVIEW_SETS, getActiveExamReviewSets } from '../examReviewSets';
import serverData from '../serverData';

describe('getActiveExamReviewSets 大考複習入口', () => {
  it('a finished exam (closed) no longer shows, even inside the grace period', () => {
    const set = EXAM_REVIEW_SETS.find((s) => s.id === 'exam-2026-10-28')!;
    expect(set.closed).toBe(true);
    expect(getActiveExamReviewSets('2026-10-29').map((s) => s.id)).not.toContain(set.id);
    expect(getActiveExamReviewSets('2026-11-04').map((s) => s.id)).not.toContain(set.id);
  });

  it('an open set still shows until its grace period ends, then expires by itself', () => {
    const open = { ...EXAM_REVIEW_SETS[0], id: 'tmp', examDate: '2030-01-10', closed: undefined };
    EXAM_REVIEW_SETS.push(open);
    try {
      expect(getActiveExamReviewSets('2030-01-05').map((s) => s.id)).toContain('tmp');
      expect(getActiveExamReviewSets('2030-01-17').map((s) => s.id)).toContain('tmp'); // +7 days
      expect(getActiveExamReviewSets('2030-01-18').map((s) => s.id)).not.toContain('tmp');
    } finally {
      EXAM_REVIEW_SETS.pop();
    }
  });
});

describe('每個大考複習清單的字都存在單字庫', () => {
  it('every wordId of every set exists in serverData, with no duplicates', () => {
    const ids = new Set(serverData.map((w) => w.id));
    for (const set of EXAM_REVIEW_SETS) {
      expect(set.wordIds.filter((id) => !ids.has(id)), set.id).toEqual([]);
      expect(new Set(set.wordIds).size, set.id).toBe(set.wordIds.length);
    }
  });
});
