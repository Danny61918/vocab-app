import { beforeEach, describe, expect, it } from 'vitest';
import adventure from '../examAdventure/exam-2026-12-30';
import {
  emptyProgress, islandsToReward, levelQuestions, loadProgress, nextLevel, recordCatch, recordLevelResult,
  runawayQuestions, saveProgress, starsFor,
} from '../examAdventure/progress';

beforeEach(() => localStorage.clear());
const level = adventure.islands[0].levels[0];
const phraseLevel = adventure.islands.find((i) => i.id === 'phrase')!.levels[0];

describe('大考冒險：每關出哪些題', () => {
  it('asks every word of the level exactly once, half in the word box', () => {
    for (const plays of [0, 1]) {
      const { box, choices } = levelQuestions(level, plays);
      const asked = [...(box?.items ?? []), ...choices].map((q) => q.wordId).sort();
      expect(asked).toEqual([...level.wordIds].sort());
      expect(box).not.toBeNull();
    }
  });
  it('swaps the box half on a replay', () => {
    expect(levelQuestions(level, 0).box!.id).not.toBe(levelQuestions(level, 1).box!.id);
  });
  it('phrase levels have no box and use the second sentence on a replay', () => {
    const a = levelQuestions(phraseLevel, 0);
    const b = levelQuestions(phraseLevel, 1);
    expect(a.box).toBeNull();
    expect(a.choices.map((q) => q.wordId)).toEqual(phraseLevel.wordIds);
    expect(a.choices.map((q) => q.id)).not.toEqual(b.choices.map((q) => q.id));
  });
});

describe('大考冒險：進度與逃跑名單', () => {
  it('stars', () => {
    expect([starsFor(0), starsFor(1), starsFor(2), starsFor(3)]).toEqual([3, 2, 2, 1]);
  });
  it('records plays, keeps the best stars, and maintains the runaway list', () => {
    let p = recordLevelResult(emptyProgress(), { levelId: 'x', firstTryWrong: [1, 2, 3], firstTryCorrect: [4] });
    expect(p.levels.x).toEqual({ plays: 1, bestStars: 1 });
    expect(p.runaway.sort()).toEqual([1, 2, 3]);
    p = recordLevelResult(p, { levelId: 'x', firstTryWrong: [], firstTryCorrect: [1, 2, 4] });
    expect(p.levels.x).toEqual({ plays: 2, bestStars: 3 });
    expect(p.runaway).toEqual([3]);
    expect(recordCatch(p, [3]).runaway).toEqual([]);
  });
  it('gives each cleared island its ticket once', () => {
    const health = adventure.islands[0];
    let p = emptyProgress();
    for (const l of health.levels) p = recordLevelResult(p, { levelId: l.id, firstTryWrong: [], firstTryCorrect: [] });
    expect(islandsToReward(adventure, p).map((i) => i.id)).toEqual(['health']);
    p = { ...p, islandRewarded: ['health'] };
    expect(islandsToReward(adventure, p)).toEqual([]);
  });
  it('runaway round asks one choice question per runaway word; next level skips cleared ones', () => {
    const p = { ...emptyProgress(), runaway: [level.wordIds[0], level.wordIds[1]] };
    expect(runawayQuestions(adventure, p).map((q) => q.wordId)).toEqual([level.wordIds[0], level.wordIds[1]]);
    expect(nextLevel(adventure, emptyProgress())!.id).toBe(level.id);
    const cleared = recordLevelResult(emptyProgress(), { levelId: level.id, firstTryWrong: [], firstTryCorrect: [] });
    expect(nextLevel(adventure, cleared)!.id).toBe(adventure.islands[0].levels[1].id);
  });
  it('saves per review set', () => {
    const p = recordLevelResult(emptyProgress(), { levelId: 'x', firstTryWrong: [7], firstTryCorrect: [] });
    saveProgress('s1', p);
    expect(loadProgress('s1').runaway).toEqual([7]);
    expect(loadProgress('s2')).toEqual(emptyProgress());
  });
});
