# Test: View Component

## Test cases

### Defaults (5 cases)
- Default dimensions: left=0, top=0, width=100, height=100
- Right and bottom are dynamic by default
- Default appearance: borderColor=#000, borderStyle=solid, bg=transparent, opacity=1
- Default align=none, default anchors
- Visible by default

### Dimension setters (2 cases)
- Setting left changes kind to set
- Setting width changes kind to set

### Dynamic right/bottom (2 cases)
- Right computed as parentWidth - (left + width)
- Bottom computed as parentHeight - (top + height)

### Align (9 cases)
- align=left: correct dimension resolution
- align=right: correct dimension resolution
- align=top: correct dimension resolution
- align=bottom: correct dimension resolution
- align=client: covers entire parent
- align=center: centers within parent
- Non-destructive: original values preserved after align=none
- align=none: respects Left, Top, Width, Height as-is

### Anchors (3 cases)
- toLeft + toRight makes width dynamic
- toTop + toBottom makes height dynamic
- Both pairs make both dynamic

### Parent/Children (5 cases)
- Constructor with parent adds child
- parent=null removes from parent
- Changing parent moves child
- addChild sets parent
- removeChild sets parent to null

### Render (7 cases)
- Renders a div element
- Applies position styles
- Fixed 1px border with border-box
- overflow=hidden
- display=none when visible=false
- Renders children inside parent
- parent=null removes child from DOM

## Edge cases
- Changing parent between two parents moves DOM element
- Multiple align switches preserve original stored values

## Results

| Suite | Cases | Status | Date |
|-------|-------|--------|------|
| Defaults | 5 | pass | 2026-03-21 |
| Dimension setters | 2 | pass | 2026-03-21 |
| Dynamic right/bottom | 2 | pass | 2026-03-21 |
| Align | 9 | pass | 2026-03-21 |
| Anchors | 3 | pass | 2026-03-21 |
| Parent/Children | 5 | pass | 2026-03-21 |
| Render | 7 | pass | 2026-03-21 |
| **Total** | **33** | **pass** | **2026-03-21** |
