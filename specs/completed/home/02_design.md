# Design: Home Page

## Technical decisions
- **Pure function**: `homePage()` returns an HTML string. No state, no side effects.
- **Navigation via anchor tags**: Standard links with `href="#/route"` that the router intercepts via `hashchange`.

## Interfaces

```typescript
export function homePage(): string;
```

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/pages/home.ts` | create | Function that returns the Home page HTML |

## Discarded alternatives
- **Page class**: Over-engineered for a function that only returns static HTML.
