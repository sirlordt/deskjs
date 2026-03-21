# Design: SPA Router

## Technical decisions
- **Hash-based routing**: Uses `window.location.hash` instead of the History API. No server-side SPA fallback configuration required.
- **Router class**: Encapsulates routes, resolution, and navigation in a single class with a fluent API (method chaining).
- **Render as function**: Each route receives a `() => string` function that returns HTML. Simple and without unnecessary abstractions.

## Interfaces

```typescript
export interface Route {
  path: string;
  render: () => string;
}

export class Router {
  constructor(containerId: string);
  addRoute(path: string, render: () => string): this;
  resolve(): void;
  navigate(path: string): void;
  start(): void;
}
```

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/router.ts` | create | Router class with route registration and hash-based resolution |

## Discarded alternatives
- **History API**: Requires server configuration to handle SPA routes. Discarded due to the no-backend constraint.
- **External library (page.js, navigo)**: Discarded due to the vanilla TS constraint.
