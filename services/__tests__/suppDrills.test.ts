import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_DRILLS } from '../mistakeBook/drills';
import { loadSkillProgress, presentOptions, recordDrillAnswer } from '../mistakeBook/drillProgress';
import { getSkill } from '../mistakeBook/skills';

const SUPP = ALL_DRILLS.filter((d) => d.id.startsWith('supp.'));
const TOPUP = ALL_DRILLS.filter((d) => d.id.startsWith('supp2.'));

describe('supplementary drill bank (supp/)', () => {
  beforeEach(() => localStorage.clear());

  it('has 6 items for each of the 12 newly covered skills', () => {
    const by = new Map<string, number>();
    for (const d of SUPP) by.set(d.skillIds[0], (by.get(d.skillIds[0]) ?? 0) + 1);
    expect(by.size).toBe(12);
    for (const [skill, n] of by) {
      expect(getSkill(skill), skill).toBeDefined();
      expect(n, skill).toBe(6);
    }
    expect(SUPP).toHaveLength(72);
  });

  it('every item grades correctly: the answer is right, every distractor is wrong', () => {
    for (const d of SUPP) {
      const shown = presentOptions(d);
      expect(shown.slice().sort(), d.id).toEqual([d.answer, ...d.distractors.map((x) => x.text)].sort());
      expect(recordDrillAnswer(d, d.answer, 1000).correct, d.id).toBe(true);
      for (const x of d.distractors) {
        expect(recordDrillAnswer(d, x.text, 1000).correct, `${d.id} / ${x.text}`).toBe(false);
      }
    }
    expect(Object.keys(loadSkillProgress()).length).toBe(12);
  });

  it('top-up items bring every skill with a drill up to at least 6 items', () => {
    const by = new Map<string, number>();
    for (const d of ALL_DRILLS) by.set(d.skillIds[0], (by.get(d.skillIds[0]) ?? 0) + 1);
    for (const [skill, n] of by) expect(n, skill).toBeGreaterThanOrEqual(6);
    expect(TOPUP).toHaveLength(65);
  });

  it('every top-up item grades correctly', () => {
    for (const d of TOPUP) {
      expect(recordDrillAnswer(d, d.answer, 1000).correct, d.id).toBe(true);
      for (const x of d.distractors) {
        expect(recordDrillAnswer(d, x.text, 1000).correct, `${d.id} / ${x.text}`).toBe(false);
      }
    }
  });
});

describe('present-continuous bank (prog.)', () => {
  const PROG = ALL_DRILLS.filter((d) => d.id.startsWith('prog.'));

  it('has 36 items led by G.PROG.present_continuous, 6 per difficulty pair in each of 6 sub-areas', () => {
    expect(PROG).toHaveLength(36);
    for (const d of PROG) expect(d.skillIds[0], d.id).toBe('G.PROG.present_continuous');
    for (let a = 0; a < 6; a++) {
      const area = PROG.slice(a * 6, a * 6 + 6);
      expect(area.map((d) => d.difficulty), `area ${a}`).toEqual([1, 1, 2, 2, 3, 3]);
    }
  });

  it('every distractor names the misconception it stands for', () => {
    for (const d of PROG) for (const x of d.distractors) expect(x.misconception, `${d.id} / ${x.text}`).toBeTruthy();
  });

  it('a third of the answers are simple present, so the bank does not teach "always pick -ing"', () => {
    const progressive = (a: string) => /(am|is|are)( not)? \w+ing$|^(Am|Is|Are)$|^are$|^is$|ing$/.test(a);
    const simple = PROG.filter((d) => !progressive(d.answer));
    expect(simple.length).toBeGreaterThanOrEqual(10);
  });

  it('every item grades correctly: the answer is right, every distractor is wrong', () => {
    for (const d of PROG) {
      expect(recordDrillAnswer(d, d.answer, 1000).correct, d.id).toBe(true);
      for (const x of d.distractors) {
        expect(recordDrillAnswer(d, x.text, 1000).correct, `${d.id} / ${x.text}`).toBe(false);
      }
    }
  });
});
