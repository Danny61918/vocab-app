// 大考冒險 (P12): static, reviewed questions for one big-test review sheet. Built by scripts/examAdventure/build.cjs.

export type AdventureKind = 'box' | 'mc' | 'prep';

export interface AdventureQuestion {
  id: string;
  wordId: number;      // serverData id
  kind: AdventureKind; // box = 字框填空, mc = 句子選擇題, prep = 片語介系詞
  stem: string;        // English sentence with exactly one ___
  answer: string;
  options?: string[];  // mc / prep: answer first in the data; shuffled when shown
}

export interface AdventureBox {
  id: string;
  bank: string[];            // the words in the box (one per item)
  items: AdventureQuestion[]; // kind 'box'
}

export interface AdventureLevel {
  id: string;           // e.g. 'health-1'
  wordIds: number[];
  boxA: AdventureBox | null; // first half of the level's words (null on the phrase island)
  boxB: AdventureBox | null;
  mc: AdventureQuestion[];   // one per word (the phrase island: up to two per phrase)
}

export interface AdventureIsland {
  id: string;
  title: string;
  emoji: string;
  levels: AdventureLevel[];
}

export interface AdventureSet {
  setId: string; // ExamReviewSet.id
  islands: AdventureIsland[];
}
