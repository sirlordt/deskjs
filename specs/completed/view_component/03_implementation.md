# Implementation: View Component

## Status
`done`

## Modified files

| File | Status | Notes |
|------|--------|-------|
| `src/components/types.ts` | done | DimensionProp, Align, Anchors types |
| `src/components/view.ts` | done | View class with model + render pattern |

## Implementation notes
- Dimensions stored in private `_left`, `_top`, etc. — never overwritten by align changes (non-destructive).
- Getters resolve dimensions by checking align first, then anchors, then returning stored values.
- `render()` creates a single `<div>` per View, reused on subsequent calls.
- Parent View uses `position: relative`, children use `position: absolute`.
- `box-sizing: border-box` ensures 1px border is subtracted from internal area.
- `parent` setter handles DOM reparenting automatically.

## Changelog

| Date | Change |
|------|--------|
| 2026-03-21 | Initial implementation with all dimension, align, anchor, and render logic |
