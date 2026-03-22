# Feature: HintView_Component

## Status
- [x] Requirement complete
- [x] Design complete
- [x] Implementation complete
- [ ] Tests passing

## Description
A highly configurable floating hint/tooltip component. It renders a positioned overlay near a target element (or the mouse cursor), supports flexible inner content (any `HTMLElement` or string), auto-flips when it overflows the viewport, and follows the project's theme×scheme system with themed background colors.

## Acceptance criteria

### Layout & Content
- [x] The inner layout must be flexible: it can accept a `View`, a plain `HTMLElement`, or any DOM node as content.
- [x] A `View` with any layout configuration can be placed inside the hint.
- [x] Content can be complex layouts (icon + title + separator + inputs + action buttons).

### Positioning (13 alignments)
- [x] Must support 13 alignment modes relative to the anchor element:
  - **Bottom edge:** `BottomLeft`, `BottomCenter`, `BottomRight`
  - **Right edge:** `RightBottom`, `RightCenter`, `RightTop`
  - **Top edge:** `TopRight`, `TopCenter`, `TopLeft`
  - **Left edge:** `LeftTop`, `LeftCenter`, `LeftBottom`
  - **Cursor:** `MouseCursor` — positions near the mouse cursor without obscuring it.

### Auto-flip / Overflow handling
- [x] When the hint overflows horizontally, it must first try other secondary alignments on the same side (e.g. `BottomCenter` → `BottomLeft` → `BottomRight`), then flip to the opposite side, then try perpendicular axes. As a last resort, center over the anchor and clamp to viewport.
- [x] When the hint overflows vertically, same cascade logic applies.
- [x] Auto-flip only considers the browser viewport, not parent containers.

### Margin
- [x] Must expose a `margin` property (in pixels, default: 2) that defines the distance between the hint and its anchor element.
- [x] When arrow is enabled, the effective margin accounts for the arrow size (margin is measured from arrow tip to anchor).

### Mouse Cursor Margin
- [x] Must expose `marginMouseCursorX` (default: 16) and `marginMouseCursorY` (default: 20) properties for independent cursor offset in MouseCursor mode.
- [x] When flipping (cursor near viewport edge), uses a small gap (4px) to stay close to the cursor.

### Trigger modes
- [x] Must support three trigger modes: `hover`, `click`, and `programmatic` (show/hide via API).
- [x] All three modes can coexist or be used independently.

### Delay & Animation
- [x] `showDelay` and `hideDelay` must be configurable (in milliseconds).
- [x] Animation must be configurable: supports `fade` (opacity transition) and `none` (instant).
- [x] Animation duration must be configurable.

### Arrow indicator
- [x] An optional arrow/triangle pointing from the hint toward the anchor element.
- [x] The arrow must be configurable: enabled/disabled, and it must auto-rotate to match the current position side.
- [x] The arrow must dynamically reposition to always point at the anchor's center, even after auto-flip.

### Styling
- [x] Background color adapts to the current theme (not transparent).
- [x] Text color adapts to the current theme.
- [x] `borderRadius`, `borderColor`, and `borderWidth` are supported as style properties.

### Theming
- [x] Must follow the project's theme×scheme system: `default`, `win95`, `colorful` themes combined with `light` and `dark` schemes (6 CSS file combinations).
- [x] Theme provides: `hintBg`, `hintBorderColor`, `hintTextColor` tokens.

### DOM structure
- [x] The root DOM element must have a fixed attribute `kind="hint"` in addition to its `id`.
- [x] The hint element must be appended directly to the document `<body>` (root level) to ensure it renders above all other content.
- [x] Must use a high z-index strategy (99999) to always render on top of other elements.

### Scroll behavior
- [x] Must hide immediately when any scroll event occurs (captured on document with `capture: true`).

### Lifecycle
- [x] Must implement `destroy()` for full cleanup (DOM removal, event listeners, timers).
- [x] Must implement the event emitter pattern (`on` / `off`) consistent with other project components.
- [x] Events: `show`, `hide`, `positionchange`.

### Demo & Tests
- [x] Must have its own dedicated demo page with comprehensive sections:
  - All 13 alignments (hover)
  - Arrow in 4 directions
  - Click trigger
  - Programmatic trigger (left + right edge, with space and at bottom)
  - Combined triggers (hover + click)
  - Animation (fade vs none)
  - Delay configurations
  - Margin variations
  - Arrow sizes
  - Border styling
  - Rich content with complex View layouts (icon + title + lines)
  - Closable hints with [x] button
  - Input hints with accept/cancel actions
  - Disabled state with toggle
  - Auto-flip at edges
  - MouseCursor following
- [ ] Must have its own test suite.

## Constraints
- No external dependencies — pure DOM implementation.
- Must be framework-agnostic (wrappable by Svelte, Vue, React, Angular, Solid adapters).

## Dependencies
- `View` component (optional content container).
- Theme system (`theme-colors.ts`, CSS theme×scheme files).
