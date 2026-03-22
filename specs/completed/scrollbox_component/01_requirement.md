# Feature: ScrollBox Component

## Status
- [ ] Requirement complete
- [ ] Design complete
- [ ] Implementation complete
- [ ] Tests passing

## Description
A container component that allows scrolling its children when they exceed the visible area. Uses ScrollBar components for navigation.

## Acceptance criteria

- [ ] Can scroll children when they are outside the view, using keyboard (up/down/left/right), mouse wheel up/down.
- [ ] Is a container component with 2 align modes: `client` and `none`. `none` = relative to parent. Non-destructive, like View.
- [ ] Has Left, Top, Width, Height properties defined when align is `none`.
- [ ] Uses the ScrollBar component to display scrollbars and integrates with them for scrolling.
- [ ] Uses an internal central layout with 4 zones.
- [ ] `verticalScroll` property: `left` | `right` | `both` — scrollbar aligns left, right, or places both.
- [ ] `horizontalScroll` property: `top` | `bottom` | `both` — scrollbar aligns top, bottom, or places both.
- [ ] `scroll` mode: `vertical` — shows only vertical scrollbar(s).
- [ ] `scroll` mode: `horizontal` — shows only horizontal scrollbar(s).
- [ ] `scroll` mode: `both` — shows all scrollbars (2 or 4).
- [ ] Has `theme` property that propagates to children including scrollbars.
- [ ] Has `scheme` property that propagates to children including scrollbars.
- [ ] Has a border option of 1px or 0px. Color and style configurable. Always 1px when enabled.
- [ ] Has background color and/or opacity.
- [ ] Has its own demo page and tests.
- [ ] Has `visible` property that hides the component and all children including scrollbars.
- [ ] Has `parent` property to change parent in the DOM.
- [ ] Must be framework wrapper-friendly (Vue, Svelte, Solid, Angular, React).
- [ ] Has `disabled` property that prevents events to children and disables scrolling.
- [ ] `disabled` propagates to children.
- [ ] Inherits from refactored View (View must support 0px border).

## Constraints
- Must use existing ScrollBar component.
- Must be framework-agnostic (standalone class with `.element`).

## Dependencies
- `specs/completed/view_component/` — inherits from refactored View.
- `specs/completed/scroll_bar_component/` — uses ScrollBar for scrollbars.
