# Design: ButtonView Component

## Technical decisions

- **Standalone component (no View inheritance)**: Like ScrollBar and HintView, ButtonView is a standalone DOM component. View's layout system (align, anchors, dimension props) adds complexity that conflicts with the button's internal flexbox layout. The button exposes `parent` as an option to attach to a View or HTMLElement, and `element` to access the root div.
- **Flexbox-based 3-section layout**: The button uses a single `<div>` with `display: flex; align-items: center` containing 3 child divs (left, center, right). This gives natural horizontal layout with vertical centering, without needing View's absolute positioning.
- **CSS-class-based theming**: Same pattern as ScrollBar and HintView. Theme×scheme CSS files define custom properties (`--btn-*`). Structural CSS in base file, colors in scheme files.
- **Toggle state via CSS class**: `.pushed` class on the root element. CSS handles the visual pressed state per theme (e.g. Win95 3D sunken border, default darkened background).
- **Focus indicator via CSS**: Each theme defines its own `:focus-visible` styles. Win95 uses a dotted inner rectangle (`outline` or `box-shadow: inset`), default/colorful use background/border color changes.
- **Content swap on push**: `leftContentPushed` and `rightContentPushed` are alternate DOM nodes. On toggle, the button swaps `display: none` / `display: ''` between normal and pushed content — no DOM removal/insertion, just visibility toggling.
- **HintView integration**: The button can create and manage a HintView internally (pass `hint` + `hintAlignment`), or accept an external HintView instance. On `destroy()`, only internally-created hints are destroyed.
- **Rotation via CSS transform**: `transform: rotate(Xdeg)` on the root element. For non-right-angle rotations, the internal HintView switches to `MouseCursor` alignment automatically.

## Structure

```
div.buttonview [kind="button"] [id="..."]
├── div.buttonview-left   (flex-shrink:0, width: 15% or custom)
│   ├── (normal content)    [hidden when pushed + pushedContent exists]
│   └── (pushed content)    [hidden when not pushed]
├── div.buttonview-center (flex:1, text-align: left|center|right)
│   └── (text or arbitrary content)
└── div.buttonview-right  (flex-shrink:0, width: 15% or custom)
    ├── (normal content)    [hidden when pushed + pushedContent exists]
    └── (pushed content)    [hidden when not pushed]
```

## Interfaces

```typescript
type ButtonTextAlign = 'left' | 'center' | 'right';

interface ButtonViewOptions {
  // --- Content ---
  text?: string;                          // center section text (shorthand)
  leftContent?: HTMLElement | string;     // left section content
  rightContent?: HTMLElement | string;    // right section content
  centerContent?: HTMLElement | string;   // center section content (overrides text)
  leftContentPushed?: HTMLElement | string;   // alternate left content when pushed
  rightContentPushed?: HTMLElement | string;  // alternate right content when pushed

  // --- Layout ---
  textAlign?: ButtonTextAlign;            // default: 'center'
  leftWidth?: number | string;            // default: '15%' (px or %)
  rightWidth?: number | string;           // default: '15%' (px or %)
  showLeft?: boolean;                     // default: true
  showRight?: boolean;                    // default: true

  // --- Toggle ---
  toggle?: boolean;                       // default: false

  // --- Appearance ---
  border?: boolean;                       // default: true
  hover?: boolean;                        // default: true
  focusable?: boolean;                    // default: true

  // --- Rotation ---
  rotation?: number;                      // default: 0 (degrees)

  // --- Theming ---
  theme?: string;                         // default: 'default'
  scheme?: ScrollBarScheme;               // default: 'light'

  // --- HintView (internal mode) ---
  hint?: HTMLElement | string;            // hint content
  hintAlignment?: HintAlignment;         // default: 'BottomCenter'

  // --- HintView (external mode) ---
  hintView?: HintView;                   // pre-configured HintView instance

  // --- State ---
  disabled?: boolean;                     // default: false
  visible?: boolean;                      // default: true

  // --- DOM ---
  parent?: HTMLElement;                   // attach to parent element
  name?: string;                          // sets id on DOM element
}
```

```typescript
type ButtonEventName = 'click';
interface ButtonClickEvent { pushed: boolean }
type ButtonEventHandler = (event: ButtonClickEvent) => void;

class ButtonView {
  // --- Config (read/write) ---
  text: string;
  textAlign: ButtonTextAlign;
  leftWidth: number | string;
  rightWidth: number | string;
  showLeft: boolean;
  showRight: boolean;
  toggle: boolean;
  border: boolean;
  hover: boolean;
  focusable: boolean;
  rotation: number;
  theme: string;
  scheme: ScrollBarScheme;
  disabled: boolean;
  visible: boolean;
  name: string;

  // --- Toggle state ---
  pushed: boolean;                        // read/write: current toggle state

  // --- Content (read/write) ---
  leftContent: HTMLElement | string | null;
  rightContent: HTMLElement | string | null;
  centerContent: HTMLElement | string | null;
  leftContentPushed: HTMLElement | string | null;
  rightContentPushed: HTMLElement | string | null;

  // --- DOM ---
  readonly element: HTMLDivElement;       // root DOM element
  readonly leftElement: HTMLDivElement;   // left section container
  readonly centerElement: HTMLDivElement; // center section container
  readonly rightElement: HTMLDivElement;  // right section container

  // --- HintView ---
  readonly hintView: HintView | null;    // internal or external hint

  // --- Methods ---
  constructor(options?: ButtonViewOptions);
  destroy(): void;                        // full cleanup

  // --- Events ---
  on(event: ButtonEventName, handler: ButtonEventHandler): this;
  off(event: ButtonEventName, handler: ButtonEventHandler): this;
}
```

## Visual states

The button has the following visual states, managed via CSS classes on the root element:

| State | CSS Class | Trigger |
|-------|-----------|---------|
| Normal | (none) | Default |
| Hover | `:hover` (CSS pseudo) | Mouse enter (if `hover: true`) |
| Active/Pressed | `:active` (CSS pseudo) | Mouse down |
| Pushed (toggle) | `.pushed` | Toggle click |
| Focused | `:focus-visible` | Keyboard tab |
| Disabled | `.disabled` | `disabled: true` |

### Win95 focus indicator

```css
.buttonview.win95:focus-visible::after {
  content: '';
  position: absolute;
  inset: 3px;
  border: 1px dotted #000;
  pointer-events: none;
}
```

### Win95 pushed state (3D sunken)

```css
.buttonview.win95.pushed {
  border-color: #808080 #fff #fff #808080; /* inverted 3D bevel */
}
```

## Click / Toggle behavior

```typescript
// On click or Enter/Space:
if (this._toggle) {
  this._pushed = !this._pushed;
  this._el.classList.toggle('pushed', this._pushed);
  this._swapPushedContent();
}
this._emit('click', { pushed: this._pushed });
```

## Content swap on push

When pushed state changes and `leftContentPushed` / `rightContentPushed` are set:

```typescript
private _swapPushedContent(): void {
  // Left
  if (this._leftContentPushedEl) {
    this._leftNormalEl.style.display = this._pushed ? 'none' : '';
    this._leftContentPushedEl.style.display = this._pushed ? '' : 'none';
  }
  // Right (same logic)
}
```

Both normal and pushed content are always in the DOM — only `display` toggles. This avoids DOM churn and keeps references stable.

## Rotation

```typescript
set rotation(v: number) {
  this._rotation = v;
  this._el.style.transform = v === 0 ? '' : `rotate(${v}deg)`;
  this._updateHintForRotation();
}

private _updateHintForRotation(): void {
  if (!this._hint) return;
  const isRightAngle = this._rotation % 90 === 0;
  if (!isRightAngle && this._hint.alignment !== 'MouseCursor') {
    this._hint.alignment = 'MouseCursor';
  }
}
```

## HintView integration

### Internal mode
```typescript
// In constructor, if options.hint is provided:
this._hintOwned = true;
this._hint = new HintView({
  anchor: this._el,
  content: options.hint,
  alignment: options.hintAlignment ?? 'BottomCenter',
  theme: this._theme,
  scheme: this._scheme,
  trigger: 'hover',
});
```

### External mode
```typescript
// In constructor, if options.hintView is provided:
this._hintOwned = false;
this._hint = options.hintView;
```

### Destroy
```typescript
destroy(): void {
  // Only destroy hint if we created it
  if (this._hint && this._hintOwned) {
    this._hint.destroy();
  }
  // ...rest of cleanup
}
```

### Theme propagation
When `theme` or `scheme` changes on the button, it propagates to the internal hint (if owned):
```typescript
set theme(v: string) {
  this._theme = v;
  this._applyClasses();
  if (this._hint && this._hintOwned) this._hint.theme = v;
}
```

## Keyboard handling

```typescript
this._on(this._el, 'keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    this._handleClick();
  }
});
```

Focus is controlled via `tabIndex`:
- `focusable: true` → `tabIndex = 0`
- `focusable: false` → `tabIndex = -1`

## Theming

### CSS files

| File | Description |
|------|-------------|
| `default_button.css` | Base structural styles, custom properties defaults |
| `default_button_light.css` | Default light colors |
| `default_button_dark.css` | Default dark colors |
| `win95_button.css` | Win95 structure: square corners, 3D borders, dotted focus rect |
| `win95_button_light.css` | Win95 light colors |
| `win95_button_dark.css` | Win95 dark colors |
| `colorful_button.css` | Colorful structure |
| `colorful_button_light.css` | Colorful light colors |
| `colorful_button_dark.css` | Colorful dark colors |

### CSS custom properties

```css
.buttonview {
  --btn-bg: ...;
  --btn-hover-bg: ...;
  --btn-active-bg: ...;
  --btn-pushed-bg: ...;
  --btn-color: ...;
  --btn-border-color: ...;
  --btn-border-radius: ...;
  --btn-focus-shadow: ...;
}
```

### Theme colors integration

New tokens added to `ThemeColors`:

```typescript
// Additions to ThemeColors
btnBg: string;
btnHoverBg: string;
btnActiveBg: string;
btnPushedBg: string;
btnColor: string;
btnBorderColor: string;
```

## DOM attributes

```html
<div class="buttonview default light" kind="button" id="myBtn" tabindex="0"
     style="transform: rotate(0deg)">
  <div class="buttonview-left" style="width: 15%">
    <!-- left content -->
  </div>
  <div class="buttonview-center" style="text-align: center">
    Button Text
  </div>
  <div class="buttonview-right" style="width: 15%">
    <!-- right content -->
  </div>
</div>
```

- `kind="button"` — fixed identifier
- `id` — from `name` option
- `.pushed` — toggle state class
- `.disabled` — disabled state class
- `.no-border` — when `border: false`
- `.no-hover` — when `hover: false`

## Lifecycle & cleanup

`destroy()` must:
1. Destroy internally-owned HintView (if any)
2. Run all registered cleanup functions (event listener removals)
3. Remove element from parent DOM
4. Clear all registered event handlers (`on` / `off`)

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/components/buttonview/buttonview.ts` | create | ButtonView class |
| `src/components/buttonview/default_button.css` | create | Default theme base styles |
| `src/components/buttonview/default_button_light.css` | create | Default light colors |
| `src/components/buttonview/default_button_dark.css` | create | Default dark colors |
| `src/components/buttonview/win95_button.css` | create | Win95 theme structure |
| `src/components/buttonview/win95_button_light.css` | create | Win95 light colors |
| `src/components/buttonview/win95_button_dark.css` | create | Win95 dark colors |
| `src/components/buttonview/colorful_button.css` | create | Colorful theme structure |
| `src/components/buttonview/colorful_button_light.css` | create | Colorful light colors |
| `src/components/buttonview/colorful_button_dark.css` | create | Colorful dark colors |
| `src/components/buttonview/buttonview-styles.ts` | create | CSS import entry point |
| `src/components/types.ts` | modify | Add ButtonView types |
| `src/components/theme-colors.ts` | modify | Add button-specific color tokens |
| `src/pages/buttonview-demo.ts` | create | Dedicated demo page |
| `src/pages/home.ts` | modify | Add ButtonView demo link |
| `src/main.ts` | modify | Register buttonview demo route |

## Discarded alternatives

- **Extending View**: Discarded because View uses absolute positioning with dimension props (left/top/width/height), which conflicts with the button's flexbox internal layout. The button needs `display: flex` for its 3-section layout, while View children use `position: absolute`. Making View support both modes would add significant complexity for minimal benefit.
- **Using `<button>` element**: Discarded because native `<button>` has browser-specific styling that's hard to fully override. A `<div>` with `role="button"` and keyboard handling gives full visual control.
- **DOM swap for pushed content**: Removing/inserting DOM nodes on toggle. Discarded in favor of `display` toggling — avoids DOM churn, keeps references stable, and prevents layout recalculation.
- **Radio group in button**: Discarded per user decision — group logic belongs to the parent container, not the individual button. The button only manages its own `pushed` state.
- **HintView always internal**: Discarded to support both modes: simple (pass `hint` string) and advanced (pass pre-configured `HintView` instance). External mode gives full control over hint configuration.
