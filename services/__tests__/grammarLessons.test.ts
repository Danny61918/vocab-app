import { describe, expect, it } from 'vitest';
import { TOPIC_REVIEW_CHAPTERS, getVisibleGrammarChapters, getVisiblePassageChapters, getVisibleTopicReviewChapters } from '../topicReview';

const GRAMMAR = TOPIC_REVIEW_CHAPTERS.filter((c) => c.kind === 'grammar');
const CJK = /[㐀-鿿]/;

describe('grammar teaching chapters', () => {
  it('are the present simple, present continuous and possessive lessons, listed apart from the passages', () => {
    expect(GRAMMAR.map((c) => c.id)).toEqual(['grammar-present-simple', 'grammar-present-continuous', 'grammar-possessive']);
    expect(getVisibleGrammarChapters().map((c) => c.id)).toEqual(GRAMMAR.map((c) => c.id));
    expect(getVisiblePassageChapters().some((c) => c.kind === 'grammar')).toBe(false);
    expect(getVisibleGrammarChapters().length + getVisiblePassageChapters().length).toBe(getVisibleTopicReviewChapters().length);
  });

  it('every question has exactly one correct option, Chinese explanation, and no parent-only remarks', () => {
    for (const c of GRAMMAR) {
      expect(c.questions.length, c.id).toBeGreaterThanOrEqual(8);
      for (const q of c.questions) {
        expect(q.explanation, q.id).toMatch(CJK);
        expect(q.explanation, q.id).not.toMatch(/考卷|家長|盲解|草稿/);
        const opts = q.options ?? [];
        if (q.questionType === 'true_false') expect(opts).toEqual(['True', 'False']);
        else {
          expect(q.questionType, q.id).toBe('multiple_choice'); // apostrophes / phrases cannot go in the letter tiles
          expect(opts.length, q.id).toBeGreaterThanOrEqual(2);
          expect(opts.length, q.id).toBeLessThanOrEqual(4);
        }
        expect(opts.filter((o) => o === q.correctAnswer), q.id).toHaveLength(1);
        expect(new Set(opts.map((o) => o.toLowerCase())).size, q.id).toBe(opts.length);
      }
    }
  });

  it('every lesson step has a Chinese explanation, example lines, and a valid think-about-it check', () => {
    for (const c of GRAMMAR) {
      expect(c.lesson, c.id).toBeDefined();
      expect(c.lesson!.steps.length, c.id).toBeGreaterThanOrEqual(5);
      for (const st of c.lesson!.steps) {
        expect(st.zh, st.id).toMatch(CJK);
        expect((st.lines ?? []).length, st.id).toBeGreaterThan(0);
        const ck = st.check!;
        expect(ck, st.id).toBeDefined();
        expect(ck.options.length, st.id).toBeGreaterThanOrEqual(2);
        expect(ck.options.length, st.id).toBeLessThanOrEqual(3);
        expect(ck.options.filter((o) => o === ck.answer), st.id).toHaveLength(1);
        expect(ck.hintZh, st.id).toMatch(CJK);
      }
    }
  });

  it('uses the school clue-word order for the continuous lesson', () => {
    const text = JSON.stringify(GRAMMAR.find((c) => c.id === 'grammar-present-continuous'));
    for (const w of ['now / right now', 'at the moment', 'at present', 'Look!', 'Listen!', 'Watch out!']) expect(text).toContain(w);
    expect(text.indexOf('at the moment')).toBeLessThan(text.indexOf('at present'));
  });

  it('puts the frequency scale in the right order in the simple lesson', () => {
    const text = JSON.stringify(GRAMMAR.find((c) => c.id === 'grammar-present-simple'));
    const order = ['always', 'usually', 'often', 'sometimes', 'rarely', 'never'].map((w) => text.indexOf(`${w}`));
    // first mention of the scale line: always → usually → often → sometimes → rarely → never
    const scale = text.indexOf('always（每次）');
    expect(scale).toBeGreaterThan(-1);
    const seg = text.slice(scale, scale + 120);
    const idx = ['always', 'usually', 'often', 'sometimes', 'rarely', 'never'].map((w) => seg.indexOf(w));
    expect(idx.every((n, i) => n > -1 && (i === 0 || n > idx[i - 1]))).toBe(true);
    expect(order.length).toBe(6);
  });
});
