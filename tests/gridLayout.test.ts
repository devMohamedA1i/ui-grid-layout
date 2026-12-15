import { describe, expect, it } from 'vitest';
import { compactVertical, findCollisions, gridHeight, moveItem } from '../src/gridLayout';
import type { GridItem } from '../src/gridLayout';

const ITEMS: GridItem[] = [
  { id: 'a', x: 0, y: 4, w: 2, h: 2 },
  { id: 'b', x: 0, y: 0, w: 2, h: 2 },
  { id: 'c', x: 2, y: 9, w: 2, h: 1 },
];

describe('grid layout', () => {
  it('detects collisions', () => {
    expect(findCollisions([
      { id: 'a', x: 0, y: 0, w: 2, h: 2 },
      { id: 'b', x: 1, y: 1, w: 2, h: 2 },
    ])).toEqual([['a', 'b']]);
  });

  it('compacts vertically without overlap', () => {
    const compacted = compactVertical(ITEMS, 4);
    expect(findCollisions(compacted)).toEqual([]);
    expect(gridHeight(compacted)).toBeLessThan(6);
    expect(compacted.find((i) => i.id === 'c')?.x).toBe(2);
  });

  it('moveItem resolves and compacts', () => {
    const moved = moveItem(ITEMS, 'a', 0, 0, 4);
    expect(findCollisions(moved)).toEqual([]);
    expect(moved.find((i) => i.id === 'b')?.y).toBeGreaterThanOrEqual(2);
  });
});
