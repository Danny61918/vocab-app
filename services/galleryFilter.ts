import { Monster } from './monsterData';

export type GalleryFilter = 'all' | 'owned' | 'missing';

export interface GallerySummary {
  total: number;
  owned: number;
  missing: number;
  // Missing monsters the gacha can still hand out vs. bosses/legendaries that must be earned by challenges.
  missingDrawable: number;
  missingChallenge: number;
}

export const filterMonsters = (monsters: Monster[], ownedIds: Set<number>, filter: GalleryFilter): Monster[] =>
  filter === 'owned'
    ? monsters.filter((m) => ownedIds.has(m.id))
    : filter === 'missing'
      ? monsters.filter((m) => !ownedIds.has(m.id))
      : monsters;

export const summarize = (monsters: Monster[], ownedIds: Set<number>): GallerySummary => {
  const missing = monsters.filter((m) => !ownedIds.has(m.id));
  const missingChallenge = missing.filter((m) => m.isLegendary).length;
  return {
    total: monsters.length,
    owned: monsters.length - missing.length,
    missing: missing.length,
    missingDrawable: missing.length - missingChallenge,
    missingChallenge,
  };
};
