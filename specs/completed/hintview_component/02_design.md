# Design: HintView Component

## Technical decisions

- **Standalone component (no View inheritance)**: HintView is appended to `document.body` at a high z-index. Inheriting View would force it into the parent-child layout system, which conflicts with its floating nature. Same rationale as ScrollBar being standalone.
- **Content slot accepts any DOM node**: The hint wraps a user-provided `HTMLElement`, `View` (via `.element`), or builds from a string. This keeps the component agnostic about what's inside.
- **Themed background**: The hint has a solid background color derived from the theme (e.g. light yellow for default/light, dark gray for default/dark). Text color also adapts. This ensures readability regardless of what's behind the hint.
- **CSS-class-based theming**: Follows the same theme×scheme CSS file pattern as ScrollBar (`default_hint_light.css`, `win95_hint_dark.css`, etc.). CSS custom properties (`--hint-*`) allow per-instance overrides.
- **Positioning via `position: fixed`**: Using `fixed` instead of `absolute` avoids offset accumulation from scrolled/positioned ancestors. The anchor's position is resolved via `getBoundingClientRect()`.
- **Smart auto-flip cascade**: When the hint overflows the viewport, it first tries other secondary alignments on the same side (e.g. `BottomCenter` → `BottomLeft`), then flips to the opposite side with all its variants, then tries perpendicular axes. Last resort: center over anchor clamped to viewport.
- **Dynamic arrow positioning**: The arrow always points at the anchor's center, not at a fixed 50% of the hint. This ensures visual correctness even after auto-flip changes the hint position.
- **Hide on scroll**: Instead of repositioning on scroll (which causes visual jitter), the hint hides immediately when any scroll event is detected (via `capture: true` on document).
- **Event emitter pattern**: `on('show')`, `on('hide')`, `on('positionchange')` — consistent with ScrollBar and ScrollBox.

## Structure

```
document.body
└── div.hint [kind="hint"] [id="..."] [position:fixed, z-index:99999]
    ├── div.hint-arrow (optional, CSS triangle, dynamically positioned toward anchor center)
    └── div.hint-content
        └── (user content: View.element | HTMLElement | text)
```

## Interfaces

```typescript
type HintAlignment =
  | 'BottomLeft' | 'BottomCenter' | 'BottomRight'
  | 'RightTop'   | 'RightCenter'  | 'RightBottom'
  | 'TopLeft'    | 'TopCenter'    | 'TopRight'
  | 'LeftTop'    | 'LeftCenter'   | 'LeftBottom'
  | 'MouseCursor';

type HintTrigger = 'hover' | 'click' | 'programmatic';

type HintAnimation = 'fade' | 'none';

interface HintViewOptions {
  // --- Positioning ---
  anchor: HTMLElement;                // required: element to attach to
  alignment?: HintAlignment;         // default: 'BottomCenter'
  margin?: number;                   // default: 2 (px distance from anchor/arrow-tip to anchor)

  // --- Content ---
  content?: HTMLElement | string;     // the hint body (can also be set later)

  // --- Trigger ---
  trigger?: HintTrigger | HintTrigger[];  // default: 'hover'

  // --- Delay ---
  showDelay?: number;                // default: 300 (ms)
  hideDelay?: number;                // default: 200 (ms)

  // --- Animation ---
  animation?: HintAnimation;        // default: 'fade'
  animationDuration?: number;        // default: 150 (ms)

  // --- Arrow ---
  arrow?: boolean;                   // default: false
  arrowSize?: number;                // default: 6 (px)

  // --- Mouse cursor offset ---
  marginMouseCursorX?: number;       // default: 16 (px)
  marginMouseCursorY?: number;       // default: 20 (px)

  // --- Styling ---
  borderRadius?: number;             // default: 4 (px)
  borderColor?: string;              // default: from theme
  borderWidth?: number;              // default: 1 (px)

  // --- Theming ---
  theme?: string;                    // default: 'default'
  scheme?: ScrollBarScheme;          // default: 'light'

  // --- Behavior ---
  disabled?: boolean;                // default: false

  // --- Identity ---
  name?: string;                     // sets id on DOM element
}
```

```typescript
type HintEventName = 'show' | 'hide' | 'positionchange';
type HintEventHandler = () => void;

class HintView {
  // --- Config (read/write) ---
  alignment: HintAlignment;
  margin: number;
  trigger: HintTrigger[];
  showDelay: number;
  hideDelay: number;
  animation: HintAnimation;
  animationDuration: number;
  arrow: boolean;
  arrowSize: number;
  borderRadius: number;
  borderColor: string;
  borderWidth: number;
  theme: string;
  scheme: ScrollBarScheme;
  disabled: boolean;
  name: string;

  // --- Content ---
  content: HTMLElement | string | null;

  // --- State (read-only) ---
  readonly visible: boolean;
  readonly currentAlignment: HintAlignment;  // actual alignment after auto-flip
  readonly element: HTMLDivElement;           // root DOM element

  // --- Methods ---
  constructor(options: HintViewOptions);
  show(): void;           // programmatic show (respects showDelay)
  hide(): void;           // programmatic hide (respects hideDelay)
  showImmediate(): void;  // bypass delay
  hideImmediate(): void;  // bypass delay
  toggle(): void;
  reposition(): void;     // recalculate position (e.g. after anchor moves)
  destroy(): void;        // full cleanup

  // --- Events ---
  on(event: HintEventName, handler: HintEventHandler): void;
  off(event: HintEventName, handler: HintEventHandler): void;
}
```

## Alignment geometry

Each alignment name encodes two pieces of information: **which side** of the anchor the hint appears on, and **how it aligns along that side**.

```
                TopLeft    TopCenter    TopRight
                  ┌───────────────────────┐
     LeftTop   ── │                       │ ──  RightTop
                  │                       │
     LeftCenter── │        ANCHOR         │ ──  RightCenter
                  │                       │
     LeftBottom── │                       │ ──  RightBottom
                  └───────────────────────┘
              BottomLeft BottomCenter BottomRight
```

**Naming convention**: `{Side}{AlignOnSide}`
- `BottomCenter` → hint below anchor, centered horizontally
- `RightTop` → hint to the right, top-aligned with anchor's top edge
- `TopLeft` → hint above anchor, left edge aligned with anchor's left edge

**MouseCursor**: Positions the hint at `(clientX + marginMouseCursorX, clientY + marginMouseCursorY)`. Follows mouse movement while visible. When flipping near viewport edges, uses a 4px gap to stay close to the cursor.

## Auto-flip cascade

When the hint doesn't fit in the viewport at the requested alignment:

```
1. Try requested alignment
2. Try other secondary alignments on SAME side (e.g. BottomCenter → BottomLeft → BottomRight)
3. Flip to opposite side, trying all its secondaries (e.g. Bottom* → Top + Left/Center/Right)
4. Try perpendicular axes with all secondaries (e.g. Bottom* → Right + Top/Center/Bottom, then Left)
5. If all overflow → center over anchor, clamp to viewport edges
```

This ensures the hint stays on the requested side as long as possible before jumping to another axis.

### Effective margin

When arrow is enabled: `effectiveMargin = margin + arrowSize` (the arrow protrudes from the hint, so the hint box must be further from the anchor). The user's `margin` represents the distance from the arrow tip to the anchor edge.

### Viewport detection

```typescript
function fitsInViewport(left: number, top: number, w: number, h: number): boolean {
  return left >= 0 && top >= 0
    && left + w <= window.innerWidth
    && top + h <= window.innerHeight;
}
```

The hint measures its own size via `offsetWidth`/`offsetHeight` after rendering (with `visibility: hidden` + `opacity: 0` on first pass to avoid flash).

## Position calculation

```typescript
function calcPosition(
  anchorRect: DOMRect,
  hintWidth: number,
  hintHeight: number,
  side: string,
  secondary: string,
  effectiveMargin: number
): { left: number; top: number }
```

**Bottom variants:**
- `BottomLeft`:   `left = anchor.left`,                                 `top = anchor.bottom + margin`
- `BottomCenter`: `left = anchor.left + anchor.width/2 - hint.width/2`, `top = anchor.bottom + margin`
- `BottomRight`:  `left = anchor.right - hint.width`,                   `top = anchor.bottom + margin`

**Top variants:** same horizontal logic, `top = anchor.top - hint.height - margin`

**Right variants:**
- `RightTop`:    `left = anchor.right + margin`,  `top = anchor.top`
- `RightCenter`: `left = anchor.right + margin`,  `top = anchor.top + anchor.height/2 - hint.height/2`
- `RightBottom`: `left = anchor.right + margin`,  `top = anchor.bottom - hint.height`

**Left variants:** same vertical logic, `left = anchor.left - hint.width - margin`

## Arrow rendering

The arrow is a CSS triangle (`border` technique) **dynamically positioned to point at the anchor's center**:

- For Bottom/Top sides: `arrowLeft = anchorCenterX - hintLeft - arrowSize`, clamped to `[minPad, hintWidth - minPad - arrowSize]`
- For Right/Left sides: `arrowTop = anchorCenterY - hintTop - arrowSize`, clamped to `[minPad, hintHeight - minPad - arrowSize]`
- `minPad = arrowSize + borderRadius` to keep the arrow away from rounded corners

When the hint auto-flips, the arrow side and position update automatically.

## Scroll behavior

The hint hides immediately on any scroll event:

```typescript
document.addEventListener('scroll', () => {
  if (this._visible) this.hideImmediate();
}, { capture: true, passive: true });
```

Using `capture: true` catches scroll events from any scrollable container, not just the document.

## Trigger behavior

### Hover
- `mouseenter` on anchor → start `showDelay` timer → `show()`
- `mouseleave` on anchor → start `hideDelay` timer → `hide()`
- `mouseenter` on hint → cancel `hideDelay` (hint stays visible while user hovers it)
- `mouseleave` on hint → start `hideDelay` timer → `hide()`

### Click
- `click` on anchor → `toggle()`
- `click` outside anchor AND hint → `hideImmediate()`

### Programmatic
- No automatic listeners attached
- User calls `show()` / `hide()` / `toggle()` directly

### Combined triggers
When multiple triggers are active (e.g. `['hover', 'click']`), all listeners are attached. The hint shows on whichever fires first.

## Animation

### Fade
```css
.hint[data-animation="fade"] {
  transition: opacity var(--hint-animation-duration) ease;
}
```
Show: `opacity 0 → 1`. Hide: `opacity 1 → 0`, then `display:none` after transition completes.

### None
No transition. `display: block` / `display: none` immediately.

## Theming

### CSS files (same pattern as ScrollBar)

| File | Description |
|------|-------------|
| `default_hint.css` | Base structural styles |
| `default_hint_light.css` | Light scheme: bg, border, text colors |
| `default_hint_dark.css` | Dark scheme colors |
| `win95_hint.css` | Win95 theme structure (square corners) |
| `win95_hint_light.css` | Win95 light colors |
| `win95_hint_dark.css` | Win95 dark colors |
| `colorful_hint.css` | Colorful theme structure (8px radius) |
| `colorful_hint_light.css` | Colorful light colors |
| `colorful_hint_dark.css` | Colorful dark colors |

### CSS custom properties

```css
.hint {
  --hint-border-color: ...;
  --hint-bg: ...;
  --hint-text-color: ...;
  --hint-border-width: ...;
  --hint-border-radius: ...;
  --hint-arrow-size: ...;
  --hint-animation-duration: ...;
}
```

### Theme colors integration

Uses `getThemeColors(theme, scheme)` from `theme-colors.ts`. Three hint-specific tokens added to `ThemeColors`:

```typescript
hintBg: string;          // background color
hintBorderColor: string; // border color
hintTextColor: string;   // text color
```

## DOM attributes

```html
<div class="hint default light" kind="hint" id="myHint" data-side="bottom" data-animation="fade"
     style="position:fixed; z-index:99999; background-color:#fffde7; color:#1a1a1a; ...">
  <div class="hint-arrow" data-side="top" style="position:absolute; ..."></div>
  <div class="hint-content">
    <!-- user content -->
  </div>
</div>
```

## Lifecycle & cleanup

`destroy()` must:
1. Clear all pending timers (`showDelay`, `hideDelay`, animation)
2. Run all registered cleanup functions (event listener removals)
3. Remove hint element from `document.body`
4. Clear all registered event handlers (`on` / `off`)

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/components/hintview/hintview.ts` | create | HintView class |
| `src/components/hintview/default_hint.css` | create | Default theme base styles |
| `src/components/hintview/default_hint_light.css` | create | Default light colors |
| `src/components/hintview/default_hint_dark.css` | create | Default dark colors |
| `src/components/hintview/win95_hint.css` | create | Win95 theme base styles |
| `src/components/hintview/win95_hint_light.css` | create | Win95 light colors |
| `src/components/hintview/win95_hint_dark.css` | create | Win95 dark colors |
| `src/components/hintview/colorful_hint.css` | create | Colorful theme base styles |
| `src/components/hintview/colorful_hint_light.css` | create | Colorful light colors |
| `src/components/hintview/colorful_hint_dark.css` | create | Colorful dark colors |
| `src/components/hintview/hintview-styles.ts` | create | CSS import entry point |
| `src/components/types.ts` | modify | Add HintView types |
| `src/components/theme-colors.ts` | modify | Add hint-specific color tokens (hintBg, hintBorderColor, hintTextColor) |
| `src/pages/hintview-demo.ts` | create | Dedicated demo page |
| `src/pages/home.ts` | modify | Add HintView demo link |
| `src/main.ts` | modify | Register hintview demo route |

## Discarded alternatives

- **Extending View**: Discarded because View participates in parent-child layout with alignment/anchoring. A hint is a floating overlay appended to `<body>` — View's layout engine would fight against `position: fixed`.
- **`position: absolute` on body**: Discarded in favor of `position: fixed` because absolute positioning relative to body shifts when the page scrolls, while fixed stays viewport-relative.
- **Transparent background**: Initially required, but changed because arbitrary HTML content needs a solid background to be readable over any page content.
- **Reposition on scroll**: Discarded in favor of hide-on-scroll. Repositioning caused visual jitter and edge cases where hints would follow content into areas where they shouldn't appear.
- **Fixed arrow at 50%**: Discarded in favor of dynamic arrow positioning toward anchor center. When auto-flip shifts the hint alignment, a fixed 50% arrow points at the wrong location.
- **Single margin for MouseCursor**: Discarded. MouseCursor needs independent X/Y offsets (`marginMouseCursorX`, `marginMouseCursorY`) because the cursor has asymmetric hotspot behavior (needs more Y offset to clear the cursor icon).
- **Popover API (`popover` attribute)**: Discarded because browser support is still inconsistent and it limits styling/animation control.
- **Single global hint container**: Discarded — each HintView manages its own DOM element for independent lifecycle and z-index control.
