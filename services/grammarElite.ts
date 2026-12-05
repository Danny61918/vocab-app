import { GrammarCategory, GrammarQuestion } from '../types';
import { ALL_DRILLS } from './mistakeBook/drills';
import { DrillItem } from './mistakeBook/drills/types';
import { GRAMMAR_BOSS_MAP } from './grammarData';
import { pickBattleQuestions } from './grammarQueue';

// Elite (閃光) battles: the same boss, harder questions and fewer hearts. The questions are the mistake-book
// drill items (each one was written for a real mistake and blind-solved before it shipped), re-shaped into
// GrammarQuestions, so the revisit practises what she actually misses instead of repeating the ordinary pool.

export const ELITE_BOSS_HP = 12;
export const ELITE_HEARTS = 2;
// A battle ends after at most (hits needed + misses allowed) answers: 12 hits and 1 miss.
export const ELITE_QUEUE = ELITE_BOSS_HP + ELITE_HEARTS - 1;

// Which drill skills feed which boss. A category with no usable drills has no elite battle yet.
const SKILL_TO_CATEGORY: Array<[RegExp, GrammarCategory]> = [
  [/^G\.(SVA|NEG|PS)\./, GrammarCategory.TENSE_PRESENT_SIMPLE],
  [/^(G\.PROG\.|M\.SPELL\.ing_form)/, GrammarCategory.TENSE_PRESENT_CONTINUOUS],
  [/^G\.POSS\./, GrammarCategory.POSSESSIVE],
];

const categoryOf = (d: DrillItem): GrammarCategory | null => {
  const skill = d.skillIds[0] ?? '';
  for (const [re, cat] of SKILL_TO_CATEGORY) if (re.test(skill)) return cat;
  return null;
};

const toQuestion = (d: DrillItem, category: GrammarCategory): GrammarQuestion => ({
  id: `elite:${d.id}`,
  category,
  sentenceContext: d.stem,
  options: [d.answer, ...d.distractors.map((o) => o.text)],
  correctAnswer: d.answer,
  ruleReminder: d.kidExplain ? `${d.kidExplain.why} ${d.kidExplain.how}` : d.explanation,
  ruleKey: d.skillIds[0],
});

// Prefer the harder items; if a category has too few of them, use all of its items.
const MIN_HARD_POOL = ELITE_QUEUE * 2;

export const ELITE_POOLS: Partial<Record<GrammarCategory, GrammarQuestion[]>> = (() => {
  const raw = new Map<GrammarCategory, DrillItem[]>();
  for (const d of ALL_DRILLS) {
    if (d.kind !== 'mc' || (d.stem.match(/___/g) ?? []).length !== 1) continue;
    const cat = categoryOf(d);
    if (!cat) continue;
    raw.set(cat, [...(raw.get(cat) ?? []), d]);
  }
  const out: Partial<Record<GrammarCategory, GrammarQuestion[]>> = {};
  for (const [cat, items] of raw) {
    const hard = items.filter((d) => d.difficulty >= 2);
    out[cat] = (hard.length >= MIN_HARD_POOL ? hard : items).map((d) => toQuestion(d, cat));
  }
  return out;
})();

export const ELITE_CATEGORIES: GrammarCategory[] = (Object.keys(GRAMMAR_BOSS_MAP) as GrammarCategory[]).filter(
  (c) => (ELITE_POOLS[c]?.length ?? 0) >= ELITE_QUEUE,
);

export const hasElite = (category: GrammarCategory): boolean => ELITE_CATEGORIES.includes(category);

export const pickEliteQuestions = (category: GrammarCategory): GrammarQuestion[] =>
  pickBattleQuestions(`elite_${category}`, ELITE_POOLS[category] ?? [], ELITE_QUEUE);

// The weakest area (present simple) comes up twice as often. Only categories whose ordinary boss is already owned take part.
const VISIT_CYCLE: GrammarCategory[] = [
  GrammarCategory.TENSE_PRESENT_SIMPLE,
  GrammarCategory.TENSE_PRESENT_CONTINUOUS,
  GrammarCategory.TENSE_PRESENT_SIMPLE,
  GrammarCategory.POSSESSIVE,
];

// Today's designated visit: same answer all day (and on every device), changes the next day.
export const todaysVisitCategory = (
  isOwned: (bossId: number) => boolean,
  today: string = new Date().toLocaleDateString('en-CA'),
): GrammarCategory | null => {
  const eligible = VISIT_CYCLE.filter((c) => hasElite(c) && isOwned(GRAMMAR_BOSS_MAP[c]));
  if (eligible.length === 0) return null;
  const dayNumber = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000);
  return eligible[dayNumber % eligible.length];
};
