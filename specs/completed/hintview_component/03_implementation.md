# Implementation: HintView_Component

## Status
`done`

## Modified files

| File | Status | Notes |
|------|--------|-------|
| `src/components/types.ts` | done | Added `HintAlignment`, `HintTrigger`, `HintAnimation`, `HintViewOptions` types with `marginMouseCursorX/Y` |
| `src/components/theme-colors.ts` | done | Added `hintBg`, `hintBorderColor`, `hintTextColor` tokens to all 6 theme×scheme combinations |
| `src/components/hintview/hintview.ts` | done | Main component class (~700 lines) |
| `src/components/hintview/default_hint.css` | done | Base structural CSS with custom properties |
| `src/components/hintview/default_hint_light.css` | done | Default light: bg `#fffde7`, border `#c0c0c0`, text `#1a1a1a` |
| `src/components/hintview/default_hint_dark.css` | done | Default dark: bg `#3a3a3a`, border `#555555`, text `#e0e0e0` |
| `src/components/hintview/win95_hint.css` | done | Win95 structure: `border-radius: 0` |
| `src/components/hintview/win95_hint_light.css` | done | Win95 light: bg `#ffffcc`, border `#808080`, text `#000000` |
| `src/components/hintview/win95_hint_dark.css` | done | Win95 dark: bg `#4a4a4a`, border `#666666`, text `#dddddd` |
| `src/components/hintview/colorful_hint.css` | done | Colorful structure: `border-radius: 8px` |
| `src/components/hintview/colorful_hint_light.css` | done | Colorful light: bg `#fef9c3`, border `#fb923c`, text `#1c1917` |
| `src/components/hintview/colorful_hint_dark.css` | done | Colorful dark: bg `#4a2608`, border `#c2410c`, text `#fef3c7` |
| `src/components/hintview/hintview-styles.ts` | done | CSS import entry point for all 9 theme files |
| `src/pages/hintview-demo.ts` | done | Comprehensive demo with 15+ sections |
| `src/pages/home.ts` | done | Added HintView Demo link |
| `src/main.ts` | done | Registered `/hintview` route and `initHintviewDemo` |

## Implementation notes

### Auto-flip improvements
The original design had a simple cascade: opposite side → perpendicular. During implementation, this proved too aggressive — a `BottomCenter` hint near the left edge would flip to `RightCenter` even though `BottomLeft` would fit perfectly. The cascade was improved to:
1. Try all secondary alignments on the same side first
2. Then flip to opposite side with all its secondaries
3. Then try perpendicular axes

### Dynamic arrow positioning
The original design specified fixed `calc(50% - arrowSize)` positioning. This breaks when the hint auto-flips (e.g. `BottomCenter` → `BottomLeft`): the arrow would point at the hint center, not the anchor center. The implementation calculates the arrow position as `anchorCenterX - hintLeft - arrowSize`, clamped to stay within `[minPad, hintWidth - minPad]` where `minPad = arrowSize + borderRadius`.

### Scroll handling
Initially attempted to reposition the hint on scroll, but this caused visual jitter and edge cases. Simplified to hide-on-scroll using `document.addEventListener('scroll', ..., { capture: true })` to catch scroll events from any container.

### Background color
The original requirement specified transparent background. Changed during implementation because arbitrary HTML content (inputs, icons, text) needs a solid background to be readable. Added `hintBg` and `hintTextColor` theme tokens.

### MouseCursor margin
Initially used a single `margin` property for cursor offset. Changed to separate `marginMouseCursorX` (default: 16) and `marginMouseCursorY` (default: 20) because the cursor icon needs more vertical clearance. When flipping near edges, uses a small 4px gap instead of the full margin.

### Effective margin with arrow
When arrow is enabled, the hint box is placed at `margin + arrowSize` from the anchor (the arrow protrudes from the hint toward the anchor). This ensures the user's `margin` value represents the visible gap between arrow tip and anchor edge.

## Changelog

| Date | Change |
|------|--------|
| 2026-03-22 | Initial implementation: component, 9 CSS files, demo page, route registration |
| 2026-03-22 | Added themed background (`hintBg`, `hintTextColor`) — content no longer on transparent bg |
| 2026-03-22 | Changed default margin from 8px to 2px |
| 2026-03-22 | Added effective margin calculation (margin + arrowSize when arrow enabled) |
| 2026-03-22 | Improved auto-flip: try same-side secondaries before flipping axis |
| 2026-03-22 | Dynamic arrow positioning: arrow points at anchor center instead of fixed 50% |
| 2026-03-22 | Hide on scroll instead of reposition |
| 2026-03-22 | Added `marginMouseCursorX` / `marginMouseCursorY` for MouseCursor mode |
| 2026-03-22 | MouseCursor flip uses 4px gap instead of full margin |
| 2026-03-22 | Demo: added programmatic triggers (left + right edge), closable hints, input hints with accept/cancel, rich View layouts |
