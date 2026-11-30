import { describe, expect, it } from 'vitest';
import { filterMonsters, summarize } from '../galleryFilter';
import { Monster } from '../monsterData';

const M = (id: number, isLegendary = false): Monster => ({ id, name: `m${id}`, image: '', filter: '', isLegendary });
const all = [M(1), M(2), M(3), M(24, true), M(25, true)];

describe('gallery filter', () => {
  const owned = new Set([1, 24]);
  it('shows everything, only owned, or only missing', () => {
    expect(filterMonsters(all, owned, 'all')).toHaveLength(5);
    expect(filterMonsters(all, owned, 'owned').map((m) => m.id)).toEqual([1, 24]);
    expect(filterMonsters(all, owned, 'missing').map((m) => m.id)).toEqual([2, 3, 25]);
  });
  it('counts how many are missing and how they can be obtained', () => {
    expect(summarize(all, owned)).toEqual({ total: 5, owned: 2, missing: 3, missingDrawable: 2, missingChallenge: 1 });
  });
  it('handles nothing owned and everything owned', () => {
    expect(summarize(all, new Set())).toMatchObject({ owned: 0, missing: 5 });
    expect(filterMonsters(all, new Set(all.map((m) => m.id)), 'missing')).toEqual([]);
  });
});
