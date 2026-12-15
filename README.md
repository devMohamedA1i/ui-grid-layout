# ui-grid-layout

Drag-and-drop dashboard grid collision solver and compaction engine with framework-agnostic pure functions over `{id, x, y, w, h}` items. Built with TypeScript for design systems, layouts, charts, and UI interaction, it runs locally in the browser and its test suite is fully testable offline.

## Problem

Dashboard grids need collision-free compaction after drags. These pure functions resolve overlaps deterministically and compact items upward, ready to wire to any drag library or renderer.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { compactVertical, findCollisions } from 'ui-grid-layout';

const items = compactVertical(rawItems, 12);
console.log(findCollisions(items));
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

`overlaps` uses strict rectangle intersection. `compactVertical` sorts by y/x then lifts each item to the first collision-free row. `resolveCollisions` pushes conflicting items below earlier ones (insertion order wins), and `moveItem` composes resolve+compact.

## Usage

```ts
import { moveItem } from 'ui-grid-layout';

const next = moveItem(items, 'chart-1', 4, 0, 12);
```

## License

Apache-2.0. See [LICENSE](LICENSE).
