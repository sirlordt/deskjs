import { describe, it, expect, beforeEach } from 'vitest';
import { View } from '../../src/components/view';

describe('View - Defaults', () => {
  it('has correct default dimensions', () => {
    const v = new View();
    expect(v.left).toEqual({ kind: 'set', value: 0 });
    expect(v.top).toEqual({ kind: 'set', value: 0 });
    expect(v.width).toEqual({ kind: 'set', value: 100 });
    expect(v.height).toEqual({ kind: 'set', value: 100 });
  });

  it('has dynamic right and bottom by default', () => {
    const v = new View();
    expect(v.right.kind).toBe('dynamic');
    expect(v.bottom.kind).toBe('dynamic');
  });

  it('has correct default appearance', () => {
    const v = new View();
    expect(v.borderColor).toBe('#000000');
    expect(v.borderStyle).toBe('solid');
    expect(v.backgroundColor).toBe('transparent');
    expect(v.opacity).toBe(1);
  });

  it('has default align=none and default anchors', () => {
    const v = new View();
    expect(v.align).toBe('none');
    expect(v.anchors).toEqual({ toLeft: true, toTop: true, toRight: false, toBottom: false });
  });

  it('is visible by default', () => {
    const v = new View();
    expect(v.visible).toBe(true);
  });
});

describe('View - Dimension setters', () => {
  it('setting left.value changes kind to set', () => {
    const v = new View();
    v.left = 50;
    expect(v.left).toEqual({ kind: 'set', value: 50 });
  });

  it('setting width changes kind to set', () => {
    const v = new View();
    v.width = 200;
    expect(v.width).toEqual({ kind: 'set', value: 200 });
  });
});

describe('View - Dynamic right/bottom computation', () => {
  it('right is computed as parentWidth - (left + width)', () => {
    const parent = new View();
    parent.width = 400;
    const child = new View(parent);
    child.left = 10;
    child.width = 100;
    expect(child.right.kind).toBe('dynamic');
    expect(child.right.value).toBe(290); // 400 - (10 + 100)
  });

  it('bottom is computed as parentHeight - (top + height)', () => {
    const parent = new View();
    parent.height = 300;
    const child = new View(parent);
    child.top = 20;
    child.height = 80;
    expect(child.bottom.kind).toBe('dynamic');
    expect(child.bottom.value).toBe(200); // 300 - (20 + 80)
  });
});

describe('View - Align', () => {
  let parent: View;
  let child: View;

  beforeEach(() => {
    document.body.innerHTML = '';
    parent = new View();
    parent.width = 400;
    parent.height = 300;
    child = new View(parent);
    child.left = 10;
    child.top = 20;
    child.width = 80;
    child.height = 60;
  });

  it('align=left', () => {
    child.align = 'left';
    parent.render();
    expect(child.left).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.top).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.right).toEqual({ kind: 'dynamic', value: 320 }); // 400 - 80
    expect(child.bottom).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.width).toEqual({ kind: 'set', value: 80 });
    expect(child.height).toEqual({ kind: 'dynamic', value: 300 });
  });

  it('align=right', () => {
    child.align = 'right';
    parent.render();
    expect(child.left).toEqual({ kind: 'dynamic', value: 320 }); // 400 - 80
    expect(child.top).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.right).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.bottom).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.width).toEqual({ kind: 'set', value: 80 });
    expect(child.height).toEqual({ kind: 'dynamic', value: 300 });
  });

  it('align=top', () => {
    child.align = 'top';
    parent.render();
    expect(child.left).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.top).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.right).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.bottom).toEqual({ kind: 'dynamic', value: 240 }); // 300 - 60
    expect(child.width).toEqual({ kind: 'dynamic', value: 400 });
    expect(child.height).toEqual({ kind: 'set', value: 60 });
  });

  it('align=bottom', () => {
    child.align = 'bottom';
    parent.render();
    expect(child.left).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.top).toEqual({ kind: 'dynamic', value: 240 }); // 300 - 60
    expect(child.right).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.bottom).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.width).toEqual({ kind: 'dynamic', value: 400 });
    expect(child.height).toEqual({ kind: 'set', value: 60 });
  });

  it('align=client', () => {
    child.align = 'client';
    parent.render();
    expect(child.left).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.top).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.right).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.bottom).toEqual({ kind: 'dynamic', value: 0 });
    expect(child.width).toEqual({ kind: 'dynamic', value: 400 });
    expect(child.height).toEqual({ kind: 'dynamic', value: 300 });
  });

  it('align=center', () => {
    child.align = 'center';
    parent.render();
    expect(child.left).toEqual({ kind: 'dynamic', value: 160 }); // (400 - 80) / 2
    expect(child.top).toEqual({ kind: 'dynamic', value: 120 }); // (300 - 60) / 2
    expect(child.right).toEqual({ kind: 'dynamic', value: 160 }); // 400 - (160 + 80)
    expect(child.bottom).toEqual({ kind: 'dynamic', value: 120 }); // 300 - (120 + 60)
    expect(child.width).toEqual({ kind: 'set', value: 80 });
    expect(child.height).toEqual({ kind: 'set', value: 60 });
  });

  it('align is non-destructive - original values preserved', () => {
    child.align = 'client';
    parent.render();
    expect(child.width.kind).toBe('dynamic');

    child.align = 'none';
    parent.render();
    expect(child.left).toEqual({ kind: 'set', value: 10 });
    expect(child.top).toEqual({ kind: 'set', value: 20 });
    expect(child.width).toEqual({ kind: 'set', value: 80 });
    expect(child.height).toEqual({ kind: 'set', value: 60 });
  });

  it('align=none respects Left, Top, Width, Height as-is', () => {
    child.align = 'none';
    parent.render();
    expect(child.left).toEqual({ kind: 'set', value: 10 });
    expect(child.top).toEqual({ kind: 'set', value: 20 });
    expect(child.width).toEqual({ kind: 'set', value: 80 });
    expect(child.height).toEqual({ kind: 'set', value: 60 });
  });
});

describe('View - Sibling-aware align', () => {
  it('client fills remaining space after top and bottom siblings', () => {
    const parent = new View();
    parent.width = 400;
    parent.height = 300;

    const top = new View(parent);
    top.height = 50;
    top.align = 'top';

    const bottom = new View(parent);
    bottom.height = 40;
    bottom.align = 'bottom';

    const client = new View(parent);
    client.align = 'client';

    parent.render();

    expect(top.left.value).toBe(0);
    expect(top.top.value).toBe(0);
    expect(top.width.value).toBe(400);
    expect(top.height.value).toBe(50);

    expect(bottom.top.value).toBe(260); // 300 - 40
    expect(bottom.width.value).toBe(400);
    expect(bottom.height.value).toBe(40);

    expect(client.left.value).toBe(0);
    expect(client.top.value).toBe(50);
    expect(client.width.value).toBe(400);
    expect(client.height.value).toBe(210); // 300 - 50 - 40
  });

  it('client fills remaining space after top, bottom, left, right siblings', () => {
    const parent = new View();
    parent.width = 400;
    parent.height = 300;

    const top = new View(parent);
    top.height = 50;
    top.align = 'top';

    const bottom = new View(parent);
    bottom.height = 40;
    bottom.align = 'bottom';

    const left = new View(parent);
    left.width = 100;
    left.align = 'left';

    const right = new View(parent);
    right.width = 80;
    right.align = 'right';

    const client = new View(parent);
    client.align = 'client';

    parent.render();

    // left should be constrained to area between top and bottom
    expect(left.top.value).toBe(50);
    expect(left.height.value).toBe(210); // 300 - 50 - 40

    // right should be constrained similarly
    expect(right.top.value).toBe(50);
    expect(right.height.value).toBe(210);

    // client fills the remaining center
    expect(client.left.value).toBe(100);
    expect(client.top.value).toBe(50);
    expect(client.width.value).toBe(220); // 400 - 100 - 80
    expect(client.height.value).toBe(210); // 300 - 50 - 40
  });

  it('two top-aligned siblings stack vertically', () => {
    const parent = new View();
    parent.width = 400;
    parent.height = 300;

    const top1 = new View(parent);
    top1.height = 50;
    top1.align = 'top';

    const top2 = new View(parent);
    top2.height = 30;
    top2.align = 'top';

    const client = new View(parent);
    client.align = 'client';

    parent.render();

    expect(top1.top.value).toBe(0);
    expect(top2.top.value).toBe(50);
    expect(client.top.value).toBe(80); // 50 + 30
    expect(client.height.value).toBe(220); // 300 - 80
  });
});

describe('View - Anchors', () => {
  let parent: View;
  let child: View;

  beforeEach(() => {
    parent = new View();
    parent.width = 400;
    parent.height = 300;
    child = new View(parent);
    child.left = 10;
    child.top = 20;
    child.width = 80;
    child.height = 60;
    child.right = 50;
    child.bottom = 40;
    child.align = 'none';
  });

  it('toLeft + toRight makes width dynamic', () => {
    child.anchors = { toLeft: true, toTop: true, toRight: true, toBottom: false };
    expect(child.width.kind).toBe('dynamic');
    expect(child.width.value).toBe(340); // 400 - 10 - 50
  });

  it('toTop + toBottom makes height dynamic', () => {
    child.anchors = { toLeft: true, toTop: true, toRight: false, toBottom: true };
    expect(child.height.kind).toBe('dynamic');
    expect(child.height.value).toBe(240); // 300 - 20 - 40
  });

  it('both pairs make both dynamic', () => {
    child.anchors = { toLeft: true, toTop: true, toRight: true, toBottom: true };
    expect(child.width.kind).toBe('dynamic');
    expect(child.width.value).toBe(340);
    expect(child.height.kind).toBe('dynamic');
    expect(child.height.value).toBe(240);
  });
});

describe('View - Parent/Children hierarchy', () => {
  it('constructor with parent adds child', () => {
    const parent = new View();
    const child = new View(parent);
    expect(child.parent).toBe(parent);
    expect(parent.children).toContain(child);
  });

  it('setting parent to null removes from parent', () => {
    const parent = new View();
    const child = new View(parent);
    child.parent = null;
    expect(child.parent).toBeNull();
    expect(parent.children).not.toContain(child);
  });

  it('changing parent moves child', () => {
    const parent1 = new View();
    const parent2 = new View();
    const child = new View(parent1);
    child.parent = parent2;
    expect(parent1.children).not.toContain(child);
    expect(parent2.children).toContain(child);
    expect(child.parent).toBe(parent2);
  });

  it('addChild sets parent', () => {
    const parent = new View();
    const child = new View();
    parent.addChild(child);
    expect(child.parent).toBe(parent);
    expect(parent.children).toContain(child);
  });

  it('removeChild sets parent to null', () => {
    const parent = new View();
    const child = new View(parent);
    parent.removeChild(child);
    expect(child.parent).toBeNull();
    expect(parent.children.length).toBe(0);
  });
});

describe('View - Render', () => {
  it('renders a div element', () => {
    const v = new View();
    const el = v.render();
    expect(el.tagName).toBe('DIV');
  });

  it('applies position styles', () => {
    const v = new View();
    v.left = 10;
    v.top = 20;
    v.width = 200;
    v.height = 150;
    const el = v.render();
    expect(el.style.left).toBe('10px');
    expect(el.style.top).toBe('20px');
    expect(el.style.width).toBe('200px');
    expect(el.style.height).toBe('150px');
  });

  it('applies fixed 1px border', () => {
    const v = new View();
    const el = v.render();
    expect(el.style.borderWidth).toBe('1px');
    expect(el.style.boxSizing).toBe('border-box');
  });

  it('applies overflow hidden', () => {
    const v = new View();
    const el = v.render();
    expect(el.style.overflow).toBe('hidden');
  });

  it('hides element when visible=false', () => {
    const v = new View();
    v.visible = false;
    const el = v.render();
    expect(el.style.display).toBe('none');
  });

  it('shows element when visible=true', () => {
    const v = new View();
    v.visible = true;
    const el = v.render();
    expect(el.style.display).not.toBe('none');
  });

  it('renders children inside parent element', () => {
    const parent = new View();
    const child = new View(parent);
    const parentEl = parent.render();
    expect(parentEl.children.length).toBe(1);
    expect(parentEl.children[0]).toBe(child.render());
  });

  it('parent=null removes child from DOM', () => {
    document.body.innerHTML = '';
    const parent = new View();
    const child = new View(parent);
    const parentEl = parent.render();
    document.body.appendChild(parentEl);
    expect(parentEl.children.length).toBe(1);

    child.parent = null;
    parent.render();
    expect(parentEl.children.length).toBe(0);
  });
});
