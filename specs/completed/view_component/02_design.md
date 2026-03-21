# Design: View Component

## Technical decisions

- **Model + render pattern**: The View is a data model. A `render()` method creates/updates the DOM. This decouples the component logic from the DOM, making it easier to wrap with frameworks (Vue, Svelte, React, Solid, Angular).
- **Class-based with inheritance**: `View` is a class that can be extended. Subclasses override or extend behavior.
- **Dimension properties as objects**: Each dimension (Left, Top, Right, Bottom, Width, Height) is a `DimensionProp` with `{ kind, value }`. The `kind` field determines if the value is user-set or dynamically computed.
- **Non-destructive align**: When align changes, `kind` switches to `dynamic` but the stored `value` is preserved. Setting `align = None` restores `kind=set` and the original values come back.
- **Anchors only with align=None**: Anchors modify which dimensions become dynamic based on opposing anchor pairs.

## Interfaces

```typescript
type DimensionKind = 'set' | 'dynamic';

interface DimensionProp {
  kind: DimensionKind;
  value: number;
}

type Align = 'none' | 'left' | 'top' | 'right' | 'bottom' | 'center' | 'client';

interface Anchors {
  toLeft: boolean;
  toTop: boolean;
  toRight: boolean;
  toBottom: boolean;
}

class View {
  // --- Dimensions ---
  left: DimensionProp;     // default: { kind: 'set', value: 0 }
  top: DimensionProp;      // default: { kind: 'set', value: 0 }
  width: DimensionProp;    // default: { kind: 'set', value: 100 }
  height: DimensionProp;   // default: { kind: 'set', value: 100 }
  right: DimensionProp;    // default: { kind: 'dynamic', value: computed }
  bottom: DimensionProp;   // default: { kind: 'dynamic', value: computed }

  // --- Appearance ---
  borderColor: string;     // default: '#000000'
  borderStyle: string;     // default: 'solid'
  // borderWidth is fixed at 1px (not configurable)
  backgroundColor: string; // default: 'transparent'
  opacity: number;         // default: 1 (range 0-1)

  // --- Layout ---
  align: Align;            // default: 'none'
  anchors: Anchors;        // default: { toLeft: true, toTop: true, toRight: false, toBottom: false }

  // --- Hierarchy ---
  parent: View | null;
  children: View[];        // read-only list
  visible: boolean;        // default: true

  // --- Methods ---
  constructor(parent?: View);
  addChild(child: View): void;
  removeChild(child: View): void;
  render(): HTMLElement;    // creates/updates DOM element
  update(): void;           // recalculates dynamic dimensions and updates DOM

  // --- Computed getters ---
  // When kind=dynamic, these return computed values:
  // right.value  = parentWidth - (left.value + width.value)
  // bottom.value = parentHeight - (top.value + height.value)
  // Align overrides are computed per the requirement spec.
}
```

## Dimension resolution order

1. Check `align` — if not `none`, override kinds and compute values per align spec
2. If `align = none`, check `anchors`:
   - `toLeft + toRight = true` → width becomes dynamic: `parentWidth - left - right`
   - `toTop + toBottom = true` → height becomes dynamic: `parentHeight - top - bottom`
3. For any `kind=dynamic` dimension, return the computed value (never the stored value)

## DOM rendering

The `render()` method creates a `<div>` with:
- `position: absolute` (relative to parent's coordinate system 0,0)
- `left`, `top`, `width`, `height` from resolved dimensions
- `border: 1px <borderStyle> <borderColor>` (fixed 1px)
- `box-sizing: border-box` (border subtracted from internal area)
- `overflow: hidden` (no scrollbars, children clipped)
- `background-color`, `opacity`
- `display: none` when `visible = false`

The parent View's DOM element has `position: relative` so children use it as coordinate origin.

## File structure

| File | Action | Description |
|------|--------|-------------|
| `src/components/view.ts` | create | View class with model + render |
| `src/components/types.ts` | create | DimensionProp, Align, Anchors types |

## Discarded alternatives

- **DOM-first approach**: Creating the div on instantiation and reading values from CSS. Discarded because it couples the model to the DOM, making framework wrappers harder.
- **Proxy-based reactivity**: Using JS Proxy for auto-updating DOM on property change. Discarded to keep it simple and let framework wrappers handle their own reactivity.
