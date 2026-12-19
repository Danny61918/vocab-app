import type { AdventureSet } from './types';
import exam20261230 from './exam-2026-12-30';

// Adventure data per exam review set (ExamReviewSet.id). Add one generated file per future big test.
const ADVENTURES: AdventureSet[] = [exam20261230];

export function getAdventureFor(setId: string): AdventureSet | null {
  return ADVENTURES.find((a) => a.setId === setId) ?? null;
}
