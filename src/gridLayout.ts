export interface GridItem {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export function overlaps(a: GridItem, b: GridItem): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

export function findCollisions(items: GridItem[]): Array<[string, string]> {
  const pairs: Array<[string, string]> = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      if (overlaps(items[i]!, items[j]!)) pairs.push([items[i]!.id, items[j]!.id]);
    }
  }
  return pairs;
}

export function compactVertical(items: GridItem[], cols: number): GridItem[] {
  const placed: GridItem[] = [];
  const sorted = [...items].sort((a, b) => a.y - b.y || a.x - b.x);
  for (const raw of sorted) {
    const item: GridItem = { ...raw, x: Math.max(0, Math.min(raw.x, cols - raw.w)), y: 0 };
    let moved = true;
    while (moved) {
      moved = false;
      for (const other of placed) {
        if (overlaps(item, other)) {
          item.y = other.y + other.h;
          moved = true;
        }
      }
    }
    placed.push(item);
  }
  return placed;
}

export function resolveCollisions(items: GridItem[], cols: number): GridItem[] {
  const result = items.map((i) => ({ ...i }));
  for (let i = 0; i < result.length; i++) {
    const item = result[i]!;
    item.x = Math.max(0, Math.min(item.x, cols - item.w));
    let guard = 0;
    let conflict = result.slice(0, i).find((o) => overlaps(item, o));
    while (conflict && guard++ < 1000) {
      item.y = conflict.y + conflict.h;
      conflict = result.slice(0, i).find((o) => overlaps(item, o));
    }
  }
  return result;
}

export function moveItem(items: GridItem[], id: string, x: number, y: number, cols: number): GridItem[] {
  const moved = items.map((i) => (i.id === id ? { ...i, x, y } : { ...i }));
  return compactVertical(resolveCollisions(moved, cols), cols);
}

export function gridHeight(items: GridItem[]): number {
  return items.reduce((max, i) => Math.max(max, i.y + i.h), 0);
}
