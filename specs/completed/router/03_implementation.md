# Implementation: SPA Router

## Status
`done`

## Modified files

| File | Status | Notes |
|------|--------|-------|
| `src/router.ts` | done | Router class with route Map, hashchange listener, 404 fallback |
| `src/main.ts` | done | Instantiates the router and registers routes |

## Implementation notes
- The router uses `Map<string, Route>` for O(1) route lookup.
- `innerHTML` is used for rendering. For future features with complex interactivity, consider DOM diffing.
- The default route is `/` when there is no hash.

## Changelog

| Date | Change |
|------|--------|
| 2026-03-21 | Initial implementation of hash-based router |
