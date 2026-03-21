# Design: ScrollBar Component

## Technical decisions

- **Extends View**: ScrollBar inherits from View. The scrollbar itself is a View root with 3 child Views managed internally.
- **Kind determines layout**: `horizontal` uses Left/Client/Right align, `vertical` uses Top/Client/Bottom align.
- **Theme as style presets**: Each theme (gtk4, win95, macos) defines a set of visual properties (colors, border styles, sizes) applied via a theme config object. No CSS classes — all inline styles via View properties.
- **Event system**: Uses native DOM events (click, mousedown, mousemove, mouseup, keydown, wheel). The component emits custom `change` events with `{ value, max }`.
- **Thumb sizing**: By default proportional to `visibleRange / totalRange`. Can be overridden with a fixed size.
- **Drag handling**: mousedown on thumb starts capture, mousemove updates position, mouseup releases.

## Structure

```
ScrollBar (View, root)
├── startZone (View, align=Left|Top)
│   ├── [custom inserted views before button]
│   └── decreaseButton (View, align=Center, icon < or ▲)
├── trackZone (View, align=Client)
│   └── thumb (View, positioned by value/max ratio)
└── endZone (View, align=Right|Bottom)
    ├── increaseButton (View, align=Center, icon > or ▼)
    └── [custom inserted views after button]
```

## Interfaces

```typescript
type ScrollBarKind = 'horizontal' | 'vertical';
type ScrollBarScheme = 'dark' | 'light';
type ScrollBarTheme = 'gtk4' | 'win95' | 'macos';

interface ScrollBarOptions {
  kind?: ScrollBarKind;          // default: 'vertical'
  scheme?: ScrollBarScheme;      // default: 'light'
  theme?: ScrollBarTheme;        // default: 'gtk4'
  min?: number;                  // default: 0
  max?: number;                  // default: 100
  value?: number;                // default: 0
  step?: number;                 // default: 1
  pageStep?: number;             // default: 10
  thumbFixedSize?: number | null;// default: null (proportional)
  showTooltip?: boolean;         // default: false
  captureParentEvents?: boolean; // default: false
  showStartZone?: boolean;       // default: true
  showEndZone?: boolean;         // default: true
}

class ScrollBar extends View {
  kind: ScrollBarKind;
  scheme: ScrollBarScheme;
  theme: ScrollBarTheme;

  // --- Value ---
  min: number;
  max: number;
  value: number;
  step: number;
  pageStep: number;

  // --- Thumb ---
  thumbFixedSize: number | null;
  showTooltip: boolean;

  // --- Zones ---
  readonly startZone: View;     // Left or Top
  readonly trackZone: View;     // Client
  readonly endZone: View;       // Right or Bottom
  readonly decreaseButton: View;
  readonly increaseButton: View;
  readonly thumb: View;

  // --- Behavior ---
  captureParentEvents: boolean;
  showStartZone: boolean;
  showEndZone: boolean;

  // --- Events ---
  onChange: ((value: number) => void) | null;

  // --- Methods ---
  constructor(parent?: View, options?: ScrollBarOptions);
  increase(amount?: number): void;  // default: step
  decrease(amount?: number): void;  // default: step

  // --- Zone customization ---
  // startZone.addChild(view) — inserts before decrease button
  // endZone.addChild(view)   — inserts after increase button
}
```

## Theme config structure

```typescript
interface ScrollBarThemeConfig {
  trackColor: string;
  trackHoverColor: string;
  thumbColor: string;
  thumbHoverColor: string;
  thumbDragColor: string;
  buttonColor: string;
  buttonHoverColor: string;
  buttonIconColor: string;
  borderColor: string;
  size: number;           // width for vertical, height for horizontal
  buttonSize: number;     // height of start/end zones
  thumbMinSize: number;   // minimum thumb length
  thumbBorderRadius: number;
}
```

Each theme+scheme combination provides a `ScrollBarThemeConfig`.

## Hover behavior on track zone

- On hover: opacity increases, track can grow thicker (configurable per theme)
- Transition handled via mouseover/mouseout DOM events updating View properties

## Click on track

- Click before thumb → `decrease(pageStep)`
- Click after thumb → `increase(pageStep)`

## Keyboard handling

- Component gets focus via `tabindex="0"` on its DOM element
- ArrowLeft/ArrowUp → `decrease(step)`
- ArrowRight/ArrowDown → `increase(step)`
- PageUp → `decrease(pageStep)`
- PageDown → `increase(pageStep)`
- Home → `value = min`
- End → `value = max`

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/components/scrollbar.ts` | create | ScrollBar class extending View |
| `src/components/scrollbar-themes.ts` | create | Theme config definitions (gtk4, win95, macos × dark/light) |
| `src/components/types.ts` | modify | Add ScrollBar types |
| `src/pages/scrollbar-demo.ts` | create | Dedicated demo page |
| `src/main.ts` | modify | Register scrollbar demo route |

## Discarded alternatives

- **CSS-based themes**: Using CSS classes per theme. Discarded because View uses inline styles and we want framework-agnostic rendering.
- **Separate Thumb component**: Creating a dedicated Thumb class. Discarded — a plain View with drag behavior is sufficient.
- **HTML native scrollbar styling**: Using `<input type="range">` or `::-webkit-scrollbar`. Discarded because it's not cross-browser consistent and not flexible enough.
