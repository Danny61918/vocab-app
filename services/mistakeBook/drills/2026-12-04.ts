import { DrillItem } from './types';
import mistakes from '../data/2026-12-04';

// Practice items grown from the 2026-12-04 weekend homework (data/2026-12-04.ts; seeds are looked up by array index,
// so that file's order must not change):
//   [0] D1  because sentence (copy "books" / "it is")
//   [1] D2  Because ..., ... (wants needs -s)
//   [2] D4  ..., so ... (roads were)
// The original wrong words are unreadable on the paper, so the drills only ask the plain patterns.

const S = {
  because: mistakes[0].id,
  becauseFirst: mistakes[1].id,
  soWere: mistakes[2].id,
};

const opt = (text: string, misconception?: string) => (misconception ? { text, misconception } : { text });

const drills: DrillItem[] = [
  {
    id: `${S.because}#v1`, seedMistakeId: S.because, skillIds: ['M.SPELL.careful_copy'], kind: 'mc',
    stem: 'Mia\'s bag is very heavy because it is full of ___.',
    answer: 'books', distractors: [opt('book', 'dropped_plural_s'), opt('a books', 'a_with_plural')],
    difficulty: 1, variation: ['context'],
    explanation: 'full of 後面接很多本書，要用複數 books；抄題目的字時，連最後的 s 都要抄對。',
  },
  {
    id: `${S.because}#v2`, seedMistakeId: S.because, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'Ben can\'t carry the box by himself ___ it is very heavy.',
    answer: 'because', distractors: [opt('so', 'so_for_reason'), opt('but', 'but_for_reason')],
    difficulty: 1, variation: ['context'],
    explanation: '箱子很重是原因，Ben 搬不動是結果；原因前面用 because。',
  },
  {
    id: `${S.becauseFirst}#v1`, seedMistakeId: S.becauseFirst, skillIds: ['M.SPELL.careful_copy'], kind: 'mc',
    stem: 'Because Anna ___ to pass the test, she studies hard every day.',
    answer: 'wants', distractors: [opt('want', '3sg_no_s'), opt('wanting', 'ing_without_be')],
    difficulty: 1, variation: ['subject'],
    explanation: 'Anna 是一個人（she），現在簡單式的動詞要加 s：wants。',
  },
  {
    id: `${S.becauseFirst}#v2`, seedMistakeId: S.becauseFirst, skillIds: ['M.SPELL.careful_copy'], kind: 'mc',
    stem: 'Because my brothers ___ to win the game, they practice every day.',
    answer: 'want', distractors: [opt('wants', '3sg_s_on_plural'), opt('wanting', 'ing_without_be')],
    difficulty: 2, variation: ['subject'],
    explanation: 'my brothers 是複數（they），動詞不加 s：want。',
  },
  {
    id: `${S.soWere}#v1`, seedMistakeId: S.soWere, skillIds: ['M.SPELL.careful_copy'], kind: 'mc',
    stem: 'The streets ___ wet and dark, so the children stayed inside.',
    answer: 'were', distractors: [opt('was', 'was_for_plural'), opt('is', 'wrong_tense')],
    difficulty: 1, variation: ['subject'],
    explanation: 'streets 是複數，後面是過去式 stayed，所以 be 動詞用 were。',
  },
  {
    id: `${S.soWere}#v2`, seedMistakeId: S.soWere, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'It rained all day, ___ the children stayed inside.',
    answer: 'so', distractors: [opt('because', 'because_for_result'), opt('but', 'but_for_result')],
    difficulty: 1, variation: ['context'],
    explanation: '下了一整天的雨是原因，孩子留在室內是結果；結果前面用 so。',
  },
];

export default drills;
