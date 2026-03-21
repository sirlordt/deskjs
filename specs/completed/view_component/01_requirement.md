# Feature: View Component

## Status
- [x] Requirement complete
- [x] Design complete
- [x] Implementation complete
- [x] Tests passing

## Description
A configurable JS View component that serves as the base building block for the UI system.

## Acceptance criteria

- [ ] This component must be the base for other components. It must be inheritable.
- [ ] This component must be designed to make it easy to create wrappers for other UI frameworks such as Vue, Svelte, Solid, React, Angular.
- [ ] Properties Left, Top, Right, Bottom, Width, Height each have 2 fields: `{ kind: 'dynamic' | 'set', value: number }`. When a number is assigned to `.value`, kind changes to `set`.
- [ ] Property Left: distance in pixels from the parent's left edge. Default: `kind=set, value=0`.
- [ ] Property Top: distance in pixels from the parent's top edge. Default: `kind=set, value=0`.
- [ ] Property Width: width in pixels of the View. Default: `kind=set, value=100`.
- [ ] Property Height: height in pixels of the View. Default: `kind=set, value=100`.
- [ ] Property Right: distance in pixels from the parent's right edge. Default: `kind=dynamic, value=(ParentWidth - (Left + Width))`.
- [ ] Property Bottom: distance in pixels from the parent's bottom edge. Default: `kind=dynamic, value=(ParentHeight - (Top + Height))`.
- [ ] General rule: when `kind=dynamic`, the computed value is returned, never the stored value.
- [ ] This component has border color and border style properties.
- [ ] This component has a fixed border width of 1 pixel. It cannot be changed. The border is subtracted from the internal area, preventing any child from being placed over the top-left border line.
- [ ] This component does not allow any child component to overflow its view. `overflow=hidden`, no scrollbars.
- [ ] This component has a background color property.
- [ ] This component has an opacity level property.
- [ ] This component is a parent container with a children list. The coordinate system is 0,0 from the top-left corner.
- [ ] This component has an `align` property: None, Left, Top, Bottom, Right, Center, Client.
- [ ] When `align = Left`:
      Aligns to the left.
      Left `{ kind: dynamic, value: 0 }`,
      Top `{ kind: dynamic, value: 0 }`,
      Right `{ kind: dynamic, value: ParentWidth - Width }`,
      Bottom `{ kind: dynamic, value: 0 }`,
      Width `{ kind: set, value: Width }`,
      Height `{ kind: dynamic, value: ParentHeight }`.
      Non-destructive: original Left, Top, Right, Bottom, Width, Height `.value` are preserved.
- [ ] When `align = Right`:
      Aligns to the right.
      Left `{ kind: dynamic, value: ParentWidth - Width }`,
      Top `{ kind: dynamic, value: 0 }`,
      Right `{ kind: dynamic, value: 0 }`,
      Bottom `{ kind: dynamic, value: 0 }`,
      Width `{ kind: set, value: Width }`,
      Height `{ kind: dynamic, value: ParentHeight }`.
      Non-destructive: original values are preserved.
- [ ] When `align = Top`:
      Aligns to the top.
      Left `{ kind: dynamic, value: 0 }`,
      Top `{ kind: dynamic, value: 0 }`,
      Right `{ kind: dynamic, value: 0 }`,
      Bottom `{ kind: dynamic, value: ParentHeight - Height }`,
      Width `{ kind: dynamic, value: ParentWidth }`,
      Height `{ kind: set, value: Height }`.
      Non-destructive: original values are preserved.
- [ ] When `align = Bottom`:
      Aligns to the bottom.
      Left `{ kind: dynamic, value: 0 }`,
      Top `{ kind: dynamic, value: ParentHeight - Height }`,
      Right `{ kind: dynamic, value: 0 }`,
      Bottom `{ kind: dynamic, value: 0 }`,
      Width `{ kind: dynamic, value: ParentWidth }`,
      Height `{ kind: set, value: Height }`.
      Non-destructive: original values are preserved.
- [ ] When `align = Client`:
      Covers the entire parent area.
      Left `{ kind: dynamic, value: 0 }`,
      Top `{ kind: dynamic, value: 0 }`,
      Right `{ kind: dynamic, value: 0 }`,
      Bottom `{ kind: dynamic, value: 0 }`,
      Width `{ kind: dynamic, value: ParentWidth }`,
      Height `{ kind: dynamic, value: ParentHeight }`.
      Non-destructive: original values are preserved.
- [ ] When `align = Center`:
      Centers within the parent.
      Left `{ kind: dynamic, value: (ParentWidth - Width) / 2 }`,
      Top `{ kind: dynamic, value: (ParentHeight - Height) / 2 }`,
      Right `{ kind: dynamic, value: 0 }`,
      Bottom `{ kind: dynamic, value: 0 }`,
      Width `{ kind: set, value: Width }`,
      Height `{ kind: set, value: Height }`.
      Non-destructive: original values are preserved.
- [ ] When `align = None`: Left, Top, Width, Height values are respected as-is.
- [ ] The component has an `anchors` property with 4 elements.
      Align must be `None` for anchors to take effect.
      `toLeft: boolean`, `toTop: boolean`, `toRight: boolean`, `toBottom: boolean`.
      `toLeft = true`: Left is always respected (default).
      `toTop = true`: Top is always respected (default).
      `toRight = true`: Right is always respected.
      `toBottom = true`: Bottom is always respected.
      `toLeft = true` AND `toRight = true`: Width is not respected, Width becomes dynamic.
      `toTop = true` AND `toBottom = true`: Height is not respected, Height becomes dynamic.
- [ ] The component has a `visible` property that hides the component but does not remove it from the DOM.
- [ ] The component has a `parent` property to define its parent. Setting it to `null` is equivalent to removing it from the DOM. Changing the parent moves it in the DOM structure to be with its new parent.

## Constraints
Any JS necessary to modify the component can be used.

## Dependencies
None.
