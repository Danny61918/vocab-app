import { beforeEach, describe, expect, it } from 'vitest';
import { recordGrammarAnswer, shortReminder } from '../grammarStuck';

describe('recordGrammarAnswer', () => {
  beforeEach(() => localStorage.clear());

  it('is stuck on the second wrong answer for the same rule, then starts counting again', () => {
    expect(recordGrammarAnswer('G.SVA.x', false)).toBe(false);
    expect(recordGrammarAnswer('G.SVA.x', false)).toBe(true);
    expect(recordGrammarAnswer('G.SVA.x', false)).toBe(false);
  });

  it('a right answer in between resets the count', () => {
    recordGrammarAnswer('G.SVA.x', false);
    recordGrammarAnswer('G.SVA.x', true);
    expect(recordGrammarAnswer('G.SVA.x', false)).toBe(false);
  });

  it('counts each rule separately', () => {
    recordGrammarAnswer('G.SVA.x', false);
    expect(recordGrammarAnswer('G.PS.y', false)).toBe(false);
  });

  it('forgets wrong answers older than a week', () => {
    const t = Date.now();
    recordGrammarAnswer('G.SVA.x', false, t);
    expect(recordGrammarAnswer('G.SVA.x', false, t + 8 * 24 * 3600 * 1000)).toBe(false);
  });
});

describe('shortReminder', () => {
  it('keeps a short rule whole', () => {
    expect(shortReminder('主詞 They 搭配 are。')).toEqual({ short: '主詞 They 搭配 are。', hasMore: false });
  });

  it('cuts a long rule to the first sentences and says there is more', () => {
    const long = 'at the moment（此刻）要用現在進行式。Mia 是單數，用 is doing。does 是平常會做的事，doing 前面少了 is，所以不能直接用 does 來表示現在正在做的動作，這兩個字長得很像，要特別小心分清楚它們的用法。';
    const r = shortReminder(long);
    expect(r.short).toBe('at the moment（此刻）要用現在進行式。Mia 是單數，用 is doing。');
    expect(r.hasMore).toBe(true);
  });

  it('always keeps the first sentence even when it is long', () => {
    const r = shortReminder('這是一句非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常非常長的規則說明。第二句。');
    expect(r.short.startsWith('這是一句')).toBe(true);
    expect(r.hasMore).toBe(true);
  });
});
