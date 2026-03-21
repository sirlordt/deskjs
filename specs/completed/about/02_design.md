# Design: About Page

## Technical decisions
- Same pattern as `homePage()`: pure function that returns an HTML string.

## Interfaces

```typescript
export function aboutPage(): string;
```

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/pages/about.ts` | create | Function that returns the About page HTML |

## Discarded alternatives
None — follows the same pattern established by Home.
