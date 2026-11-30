import { beforeEach, describe, expect, it } from 'vitest';
import { ELITE_CATEGORIES, ELITE_POOLS, ELITE_QUEUE, hasElite, pickEliteQuestions, todaysVisitCategory } from '../grammarElite';
import { GRAMMAR_BOSS_MAP } from '../grammarData';
import { MONSTER_DATA } from '../monsterData';
import { ELITE_DAYS_REQUIRED, bossDaysWon, gachaPoolIds, getUserData, recordBossWin, recordEliteWin, shinyIdFor } from '../gamification';
import { GrammarCategory } from '../../types';

beforeEach(() => localStorage.clear());

describe('elite pools', () => {
  it('cover present simple, present continuous and possessive with enough questions for a battle', () => {
    for (const c of [GrammarCategory.TENSE_PRESENT_SIMPLE, GrammarCategory.TENSE_PRESENT_CONTINUOUS, GrammarCategory.POSSESSIVE]) {
      expect(hasElite(c), c).toBe(true);
      expect(ELITE_POOLS[c]!.length, c).toBeGreaterThanOrEqual(ELITE_QUEUE * 2);
    }
  });
  it('every question has exactly one blank, the answer among distinct options, and a Chinese reminder', () => {
    for (const c of ELITE_CATEGORIES) {
      for (const q of ELITE_POOLS[c]!) {
        expect(q.sentenceContext.split('___').length, q.id).toBe(2);
        expect(q.options, q.id).toContain(q.correctAnswer);
        expect(new Set(q.options).size, q.id).toBe(q.options.length);
        expect(q.ruleReminder, q.id).toMatch(/[一-鿿]/);
      }
      expect(new Set(ELITE_POOLS[c]!.map((q) => q.id)).size).toBe(ELITE_POOLS[c]!.length);
    }
  });
  it('a battle gets exactly ELITE_QUEUE distinct questions', () => {
    for (const c of ELITE_CATEGORIES) {
      const picked = pickEliteQuestions(c);
      expect(picked).toHaveLength(ELITE_QUEUE);
      expect(new Set(picked.map((q) => q.id)).size).toBe(ELITE_QUEUE);
    }
  });
});

describe('shiny monsters', () => {
  it('exist for every elite category, are legendary, and are not in the gacha pool', () => {
    for (const c of ELITE_CATEGORIES) {
      const id = shinyIdFor(GRAMMAR_BOSS_MAP[c]);
      expect(MONSTER_DATA[id], c).toBeDefined();
      expect(MONSTER_DATA[id].isLegendary).toBe(true);
      expect(gachaPoolIds()).not.toContain(id);
    }
  });
  it('need ELITE_DAYS_REQUIRED different days, and ordinary boss days never count toward them', () => {
    const boss = GRAMMAR_BOSS_MAP[GrammarCategory.TENSE_PRESENT_SIMPLE];
    for (let d = 1; d <= 5; d++) recordBossWin(boss, `2026-12-0${d}`);
    expect(bossDaysWon(shinyIdFor(boss))).toBe(0);
    for (let d = 1; d < ELITE_DAYS_REQUIRED; d++) {
      const r = recordEliteWin(boss, `2026-12-${String(d).padStart(2, '0')}`);
      expect(r.newlyUnlocked).toBe(false);
    }
    const again = recordEliteWin(boss, '2026-12-09');
    expect(again.firstToday).toBe(false);
    expect(again.newlyUnlocked).toBe(false);
    const last = recordEliteWin(boss, '2026-12-10');
    expect(last.firstToday).toBe(true);
    expect(last.newlyUnlocked).toBe(true);
    expect(getUserData().ownedMonsters[shinyIdFor(boss)]).toBeDefined();
  });
});

describe('todaysVisitCategory', () => {
  const ownsAll = () => true;
  it('is null when no ordinary boss is owned', () => {
    expect(todaysVisitCategory(() => false, '2026-12-01')).toBeNull();
  });
  it('is stable for a given day and only picks owned bosses', () => {
    expect(todaysVisitCategory(ownsAll, '2026-12-01')).toBe(todaysVisitCategory(ownsAll, '2026-12-01'));
    const onlyCont = (id: number) => id === GRAMMAR_BOSS_MAP[GrammarCategory.TENSE_PRESENT_CONTINUOUS];
    for (let d = 1; d <= 9; d++) expect(todaysVisitCategory(onlyCont, `2026-12-0${d}`)).toBe(GrammarCategory.TENSE_PRESENT_CONTINUOUS);
  });
  it('never repeats on consecutive days when all three are owned, and present simple comes up most', () => {
    const counts: Record<string, number> = {};
    let prev: string | null = null;
    for (let d = 1; d <= 28; d++) {
      const c = todaysVisitCategory(ownsAll, `2026-12-${String(d).padStart(2, '0')}`)!;
      expect(c).not.toBe(prev);
      prev = c;
      counts[c] = (counts[c] ?? 0) + 1;
    }
    expect(counts[GrammarCategory.TENSE_PRESENT_SIMPLE]).toBeGreaterThan(counts[GrammarCategory.POSSESSIVE]);
  });
});
