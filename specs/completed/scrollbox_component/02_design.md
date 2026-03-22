# Design: ScrollBox Component

## Technical decisions

- **Extends View**: ScrollBox inherits from the refactored View (borderWidth=0 by default, overflow configurable). Gets positioning, align, parent/children, visible, disabled, destroy() for free.
- **Uses ScrollBar composition**: Creates ScrollBar instances internally, not inheritance. ScrollBar stays standalone.
- **Layout with 4 zones**: Internal DOM structure uses flexbox for the scrollbar layout around the content area. The View's children go into a content container that scrolls.
- **Scroll position as transform**: Content scrolling uses `transform: translate()` on the content container instead of native scroll. This gives pixel-perfect control and matches the ScrollBar values.
- **Event delegation**: Keyboard, wheel, and ScrollBar events all update a single `scrollX`/`scrollY` state, which updates both the content transform and the ScrollBar values.

## Structure

```
ScrollBox (extends View)
├── DOM: root div (from View)
│   ├── topRow (flex row, optional)
│   │   ├── corner-tl (optional)
│   │   ├── hScrollTop (ScrollBar horizontal, optional)
│   │   └── corner-tr (optional)
│   ├── middleRow (flex row, flex:1)
│   │   ├── vScrollLeft (ScrollBar vertical, optional)
│   │   ├── contentClip (overflow:hidden, flex:1)
│   │   │   └── contentContainer (children go here, transformed)
│   │   └── vScrollRight (ScrollBar vertical, optional)
│   └── bottomRow (flex row, optional)
│       ├── corner-bl (optional)
│       ├── hScrollBottom (ScrollBar horizontal, optional)
│       └── corner-br (optional)
```

## Interfaces

```typescript
type ScrollMode = 'vertical' | 'horizontal' | 'both';
type VerticalScrollPosition = 'left' | 'right' | 'both';
type HorizontalScrollPosition = 'top' | 'bottom' | 'both';

interface ScrollBoxOptions {
  scroll?: ScrollMode;                    // default: 'both'
  verticalScroll?: VerticalScrollPosition;   // default: 'right'
  horizontalScroll?: HorizontalScrollPosition; // default: 'bottom'
  theme?: string;                         // propagates to ScrollBars
  scheme?: ScrollBarScheme;               // propagates to ScrollBars
  scrollBarSize?: ScrollBarSize;          // propagates to ScrollBars
  contentWidth?: number;                  // total scrollable width
  contentHeight?: number;                 // total scrollable height
  borderWidth?: number;                   // 0 or 1, default: 1
  borderColor?: string;
  borderStyle?: string;
  backgroundColor?: string;
  opacity?: number;
  disabled?: boolean;
  scrollBarHover?: boolean;               // hover mode for scrollbars
}

class ScrollBox extends View {
  // --- Scroll state ---
  scrollX: number;
  scrollY: number;
  contentWidth: number;
  contentHeight: number;

  // --- Config ---
  scroll: ScrollMode;
  verticalScroll: VerticalScrollPosition;
  horizontalScroll: HorizontalScrollPosition;

  // --- ScrollBar access ---
  readonly hScrollTop: ScrollBar | null;
  readonly hScrollBottom: ScrollBar | null;
  readonly vScrollLeft: ScrollBar | null;
  readonly vScrollRight: ScrollBar | null;

  // --- Content ---
  readonly contentElement: HTMLDivElement;  // where children are added

  // --- Methods ---
  constructor(parent?: View, options?: ScrollBoxOptions);
  scrollTo(x: number, y: number): void;
  scrollBy(dx: number, dy: number): void;

  // --- Events (inherited from View) ---
  // on('scroll', (x, y) => void)
}
```

## Scroll calculation

- `contentWidth` / `contentHeight`: total size of scrollable content
- View's `width` / `height`: visible area
- `scrollX` range: `0` to `max(0, contentWidth - visibleWidth)`
- `scrollY` range: `0` to `max(0, contentHeight - visibleHeight)`
- ScrollBar `max` = computed from content vs visible size
- Content container: `transform: translate(-scrollX, -scrollY)`

## ScrollBar synchronization

- When user drags ScrollBar → update `scrollX`/`scrollY` → update content transform
- When user uses wheel/keyboard → update `scrollX`/`scrollY` → update ScrollBar value → update content transform
- All scrollbars with same orientation stay in sync (when `both` is used)

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/components/scrollbox/scrollbox.ts` | create | ScrollBox class extending View |
| `src/components/scrollbox/scrollbox.css` | create | ScrollBox styles |
| `src/components/types.ts` | modify | Add ScrollBox types |
| `src/pages/scrollbox-demo.ts` | create | Dedicated demo page |
| `src/main.ts` | modify | Register scrollbox demo route |

## Discarded alternatives

- **Native overflow:auto**: Using browser's native scroll. Discarded because we need custom ScrollBar integration and pixel-perfect control.
- **ScrollBox as standalone (not extending View)**: Discarded per user decision — refactoring View to be a proper base class is preferred for consistency.
