# Feature: ScrollBar Component

## Status
- [ ] Requirement complete
- [ ] Design complete
- [ ] Implementation complete
- [ ] Tests passing

## Description
A scrollbar component that mimics a system scrollbar. Highly customizable. Derived from View.

## Acceptance criteria

- [ ] Must support 2 kinds: `vertical` and `horizontal`.
- [ ] Has a `scheme` property: `dark` | `light`.
- [ ] Has a `theme` property: `gtk4` | `win95` | `macos`.
- [ ] Must be a root View with 3 sub-views.
- [ ] In `kind = horizontal`: sub-views are aligned Left, Client, Right.
- [ ] In `kind = vertical`: sub-views are aligned Top, Client, Bottom.
- [ ] The Left/Top zone can be hidden on demand.
- [ ] Inside the Left/Top zone there is another view with a centered icon (`<` / `▲`), which must be customizable and/or hideable, and triggers a decrease on click.
- [ ] The Left/Top zone must allow inserting elements before the decrease button.
- [ ] The Right/Bottom zone can be hidden on demand.
- [ ] Inside the Right/Bottom zone there is another view with a centered icon (`>` / `▼`), which must be customizable and/or hideable, and triggers an increase on click.
- [ ] The Right/Bottom zone must allow inserting elements after the increase button.
- [ ] The Client zone has a thumb View that slides to indicate position. Its size is proportional to the scroll range (but can be set to a fixed size). It is draggable for fast scrolling. It has a tooltip showing `pos / max` when the option is enabled.
- [ ] The Client zone is not hideable. But it reacts to hover to decrease/increase its opacity and/or grow thicker.
- [ ] The Client zone is clickable to move the thumb to the click position.
- [ ] Emits events for keyboard: left/up = decrease, right/down = increase.
- [ ] Emits events for mouse: scroll down = decrease, scroll up = increase.
- [ ] Captures these events from its parent if `captureParentEvents = true`.
- [ ] Captures keyboard focus for itself.
- [ ] Create a dedicated demo page for this component.
- [ ] Derived from View — inherits positioning, hierarchy, and rendering.

## Constraints
- Must use the existing View component as base class.
- No external dependencies.

## Dependencies
- `specs/completed/view_component/` — extends the View class.
