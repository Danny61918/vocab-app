/**
 * 大考冒險 (P12) progress and rewards. Pure helpers (state in, state out) plus thin localStorage wrappers.
 * Design: .doc/v2.0/phase-12-exam-adventure/DESIGN.md.
 */
import type { AdventureBox, AdventureIsland, AdventureLevel, AdventureQuestion, AdventureSet } from './types';

export const STORAGE_KEY = 'vocab_exam_adventure';
export const COINS_PER_CORRECT = 10; // first-try correct answer
export const LEVEL_CLEAR_COINS = 30;

export interface LevelRecord {
  plays: number;
  bestStars: number; // 0 = never cleared
}

export interface SetProgress {
  levels: Record<string, LevelRecord>;
  runaway: number[];        // word ids missed on the first try and not caught back yet
  islandRewarded: string[]; // islands whose gacha ticket was already given
}

export const emptyProgress = (): SetProgress => ({ levels: {}, runaway: [], islandRewarded: [] });

/** 3 stars: no first-try mistake; 2: one or two; 1: cleared with more. */
export function starsFor(firstTryWrong: number): number {
  if (firstTryWrong === 0) return 3;
  if (firstTryWrong <= 2) return 2;
  return 1;
}

/**
 * Which questions a play of the level asks. Each word is asked once: half of the words in a word box, the other
 * half as choice questions, swapping halves on every other play so a replay is not the same game.
 * The phrase island has no boxes; it alternates between each phrase's two sentences.
 */
export function levelQuestions(level: AdventureLevel, plays: number): { box: AdventureBox | null; choices: AdventureQuestion[] } {
  const odd = plays % 2 === 1;
  if (!level.boxA && !level.boxB) {
    const choices: AdventureQuestion[] = [];
    for (const id of level.wordIds) {
      const qs = level.mc.filter((q) => q.wordId === id);
      if (qs.length) choices.push(odd && qs[1] ? qs[1] : qs[0]);
    }
    return { box: null, choices };
  }
  const box = (odd ? level.boxB : level.boxA) ?? level.boxA ?? level.boxB;
  const inBox = new Set(box ? box.items.map((q) => q.wordId) : []);
  return { box, choices: level.mc.filter((q) => !inBox.has(q.wordId)) };
}

export interface LevelResult {
  levelId: string;
  firstTryWrong: number[];   // word ids
  firstTryCorrect: number[]; // word ids
}

/** Records a finished play: plays, best stars, and the runaway list (new misses in, words answered right out). */
export function recordLevelResult(p: SetProgress, r: LevelResult): SetProgress {
  const prev = p.levels[r.levelId] ?? { plays: 0, bestStars: 0 };
  const stars = starsFor(new Set(r.firstTryWrong).size);
  const runaway = new Set(p.runaway);
  r.firstTryCorrect.forEach((id) => runaway.delete(id));
  r.firstTryWrong.forEach((id) => runaway.add(id));
  return {
    ...p,
    levels: { ...p.levels, [r.levelId]: { plays: prev.plays + 1, bestStars: Math.max(prev.bestStars, stars) } },
    runaway: [...runaway],
  };
}

/** Catching runaways: words answered right leave the list. */
export function recordCatch(p: SetProgress, caught: number[]): SetProgress {
  const gone = new Set(caught);
  return { ...p, runaway: p.runaway.filter((id) => !gone.has(id)) };
}

export const islandCleared = (island: AdventureIsland, p: SetProgress): boolean =>
  island.levels.every((l) => (p.levels[l.id]?.bestStars ?? 0) > 0);

/** Islands that are cleared now and have not been rewarded yet (each island gives one gacha ticket, once). */
export function islandsToReward(set: AdventureSet, p: SetProgress): AdventureIsland[] {
  return set.islands.filter((i) => islandCleared(i, p) && !p.islandRewarded.includes(i.id));
}

/** One choice question per runaway word, for the "catch the runaways" round (at most `limit`). */
export function runawayQuestions(set: AdventureSet, p: SetProgress, limit = 10): AdventureQuestion[] {
  const byWord = new Map<number, AdventureQuestion>();
  for (const l of set.islands.flatMap((i) => i.levels)) {
    for (const q of l.mc) if (!byWord.has(q.wordId)) byWord.set(q.wordId, q);
  }
  return p.runaway.map((id) => byWord.get(id)).filter((q): q is AdventureQuestion => !!q).slice(0, limit);
}

/** The level to suggest next: the first one never cleared, in map order (null when all are cleared). */
export function nextLevel(set: AdventureSet, p: SetProgress): AdventureLevel | null {
  for (const l of set.islands.flatMap((i) => i.levels)) if (!(p.levels[l.id]?.bestStars)) return l;
  return null;
}

// ---- storage ----
type Store = Record<string, SetProgress>;

function readStore(): Store {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

export function loadProgress(setId: string): SetProgress {
  const p = readStore()[setId];
  return p ? { ...emptyProgress(), ...p } : emptyProgress();
}

export function saveProgress(setId: string, p: SetProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readStore(), [setId]: p }));
}
