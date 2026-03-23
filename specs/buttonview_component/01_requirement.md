# Feature: ButtonView_Component

## Status
- [ ] Requirement complete
- [ ] Design complete
- [ ] Implementation complete
- [ ] Tests passing

## Description
A highly configurable button component based on the View component. Supports 3-section layout (left/center/right), toggle mode, theming, rotation, keyboard interaction, focus indicators, and HintView integration.

## Acceptance criteria

### Base
- [ ] Must extend or be based on the `View` component.
- [ ] Inherits `parent`, `visible`, `disabled`, `destroy()`, event emitter (`on`/`off`) from View.
- [ ] Must be framework-agnostic (wrappable by Svelte, Vue, React, Angular, Solid adapters).

### 3-section layout
- [ ] The button has 3 horizontal sections: **Left**, **Center**, **Right**.
- [ ] Each section can contain any arbitrary content: text, icons, HTML elements, Views, or even another ButtonView.
- [ ] **Left section**: default width is 15% of the button width, adjustable in pixels or percentage. Can be hidden.
- [ ] **Center section**: takes remaining space (flex). Default content is text. Can contain anything.
- [ ] **Right section**: default width is 15% of the button width, adjustable in pixels or percentage. Can be hidden.
- [ ] Both Left and Right sections can be hidden independently, or both at once (button with text only).
- [ ] Left and Right sections can be visible but empty (no content).
- [ ] Vertical alignment is always centered across all 3 sections.

### Center alignment
- [ ] The center section content can be aligned horizontally: `left`, `center` (default), or `right`.

### Toggle / Push mode
- [ ] Must support a `toggle` property. When `toggle: true`, clicking the button toggles its `pushed` state (stays pressed on click, releases on next click).
- [ ] When `toggle: false` (default), the button behaves as a normal momentary button.
- [ ] Left and Right sections support alternate content for the pushed state: `leftContentPushed` and `rightContentPushed`. When pushed and these are set, the content swaps automatically (e.g. icon X → icon Check).

### Events
- [ ] Emits a single `click` event. The event payload includes `{ pushed: boolean }` to indicate the toggle state (always `false` for non-toggle buttons).

### Theming
- [ ] Must support `default`, `win95`, `colorful` themes combined with `light` and `dark` schemes.
- [ ] Must use the global theme color table (`theme-colors.ts`).

### Border
- [ ] Border must be configurable: visible or hidden.

### Hover
- [ ] Hover effect must be configurable: enabled or disabled.

### Focus & Keyboard
- [ ] Must support `focusable` property (controls `tabIndex`).
- [ ] When focused, pressing `Enter` or `Space` must trigger click/toggle.
- [ ] Focus indicator must be configurable per theme:
  - **Win95**: dotted rectangle inset a few pixels from the button border.
  - **Default/Colorful**: background color change, text color change, or hover-like effect — as defined by the theme CSS.

### Rotation
- [ ] Must support arbitrary rotation via CSS `transform: rotate()`. E.g. `-90deg` for vertical-up, `+90deg` for vertical-down, or any angle like `35deg`.
- [ ] Rotation applies to the visual rendering and the hit area (native CSS behavior).
- [ ] HintView does NOT rotate. For right-angle rotations (0, 90, -90, 180), the hint follows the rotated anchor's bounding box normally. For non-right-angle rotations (e.g. 35deg), the hint automatically switches to `MouseCursor` alignment to avoid complex positioning.

### HintView integration
- [ ] Must support showing a HintView on hover/click.
- [ ] Two modes:
  - **Internal**: pass `hint: string | HTMLElement` + `hintAlignment` and the button creates/manages the HintView internally.
  - **External**: pass a pre-configured `HintView` instance and the button uses it as-is.

### Properties
- [ ] `disabled`: disables the button (no click, no hover, reduced opacity).
- [ ] `visible`: shows/hides the button.
- [ ] `parent`: attach to a parent DOM element or View.

### Demo & Tests
- [ ] Must have its own dedicated demo page.
- [ ] Must have its own test suite.

## Constraints
- No external dependencies — pure DOM implementation.
- Must be framework-agnostic (wrappable by Svelte, Vue, React, Angular, Solid adapters).
- Radio group behavior (only one pushed in a group) is the parent's responsibility, not the button's.

## Dependencies
- `View` component (base class).
- `HintView` component (optional hint integration).
- Theme system (`theme-colors.ts`, CSS theme×scheme files).
