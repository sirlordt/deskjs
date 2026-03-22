import type { DimensionProp, Align, Anchors, Rect } from './types';

function dim(kind: 'set' | 'dynamic', value: number): DimensionProp {
  return { kind, value };
}

export class View {
  // --- Stored values (never lost by align changes) ---
  private _left: DimensionProp = dim('set', 0);
  private _top: DimensionProp = dim('set', 0);
  private _width: DimensionProp = dim('set', 100);
  private _height: DimensionProp = dim('set', 100);
  private _right: DimensionProp = dim('dynamic', 0);
  private _bottom: DimensionProp = dim('dynamic', 0);

  // --- Resolved rect from parent layout pass ---
  private _alignRect: Rect | null = null;

  // --- Appearance ---
  borderColor: string = '#000000';
  borderStyle: string = 'solid';
  borderWidth: number = 1;
  backgroundColor: string = 'transparent';
  opacity: number = 1;
  overflow: string = 'hidden';

  // --- Layout ---
  private _align: Align = 'none';
  anchors: Anchors = { toLeft: true, toTop: true, toRight: false, toBottom: false };

  // --- Identity ---
  private _name: string = '';

  // --- Hierarchy ---
  private _parent: View | null = null;
  private _children: View[] = [];
  visible: boolean = true;

  // --- State ---
  private _disabled: boolean = false;

  // --- DOM ---
  protected _el: HTMLDivElement | null = null;
  private _destroyed: boolean = false;

  // --- Cleanup ---
  protected _cleanups: Array<() => void> = [];

  constructor(parent?: View) {
    if (parent) {
      this.parent = parent;
    }
  }

  // =====================
  // Identity
  // =====================

  get name(): string {
    return this._name;
  }
  set name(value: string) {
    this._name = value;
    if (this._el) {
      this._el.id = value;
    }
  }

  // =====================
  // Disabled
  // =====================

  get disabled(): boolean {
    return this._disabled;
  }
  set disabled(value: boolean) {
    this._disabled = value;
    if (this._el) {
      this._el.style.pointerEvents = value ? 'none' : '';
      this._el.style.opacity = value ? String(Math.min(this.opacity, 0.5)) : String(this.opacity);
    }
    for (const child of this._children) {
      child.disabled = value;
    }
  }

  // =====================
  // Destroy / cleanup
  // =====================

  destroy(): void {
    if (this._destroyed) return;
    this._destroyed = true;

    // Destroy children first
    for (const child of [...this._children]) {
      child.destroy();
    }

    // Run all registered cleanups
    for (const cleanup of this._cleanups) {
      cleanup();
    }
    this._cleanups.length = 0;

    // Remove from parent
    if (this._parent) {
      this._parent._removeChildInternal(this);
    }

    // Remove element from DOM
    if (this._el && this._el.parentNode) {
      this._el.parentNode.removeChild(this._el);
    }

    this._parent = null;
    this._children.length = 0;
    this._el = null;
  }

  get isDestroyed(): boolean {
    return this._destroyed;
  }

  /** Register a DOM event listener with automatic cleanup on destroy */
  protected _on<K extends keyof HTMLElementEventMap>(
    el: HTMLElement | Document,
    event: K,
    handler: (e: HTMLElementEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ): void {
    el.addEventListener(event, handler as EventListener, options);
    this._cleanups.push(() => el.removeEventListener(event, handler as EventListener, options));
  }

  // =====================
  // Dimension accessors
  // =====================

  get left(): DimensionProp {
    if (this._alignRect && this._align !== 'none') {
      return dim('dynamic', this._alignRect.left);
    }
    if (this._align === 'none' && !this.anchors.toLeft && this.anchors.toRight) {
      return dim('dynamic', this._parentWidth - this._right.value - this.width.value);
    }
    return this._left;
  }
  set left(v: number) {
    this._left.value = v;
    this._left.kind = 'set';
  }

  get top(): DimensionProp {
    if (this._alignRect && this._align !== 'none') {
      return dim('dynamic', this._alignRect.top);
    }
    if (this._align === 'none' && !this.anchors.toTop && this.anchors.toBottom) {
      return dim('dynamic', this._parentHeight - this._bottom.value - this.height.value);
    }
    return this._top;
  }
  set top(v: number) {
    this._top.value = v;
    this._top.kind = 'set';
  }

  get width(): DimensionProp {
    if (this._alignRect && this._align !== 'none') {
      const keepSet = this._align === 'left' || this._align === 'right' || this._align === 'center';
      return dim(keepSet ? 'set' : 'dynamic', this._alignRect.width);
    }
    if (this._align === 'none' && this.anchors.toLeft && this.anchors.toRight) {
      return dim('dynamic', this._parentWidth - this._left.value - this._right.value);
    }
    return this._width;
  }
  set width(v: number) {
    this._width.value = v;
    this._width.kind = 'set';
  }

  get height(): DimensionProp {
    if (this._alignRect && this._align !== 'none') {
      const keepSet = this._align === 'top' || this._align === 'bottom' || this._align === 'center';
      return dim(keepSet ? 'set' : 'dynamic', this._alignRect.height);
    }
    if (this._align === 'none' && this.anchors.toTop && this.anchors.toBottom) {
      return dim('dynamic', this._parentHeight - this._top.value - this._bottom.value);
    }
    return this._height;
  }
  set height(v: number) {
    this._height.value = v;
    this._height.kind = 'set';
  }

  get right(): DimensionProp {
    if (this._align !== 'none') {
      return dim('dynamic', this._parentWidth - (this.left.value + this.width.value));
    }
    if (this._right.kind === 'dynamic' || !this.anchors.toRight) {
      return dim('dynamic', this._parentWidth - (this._left.value + this.width.value));
    }
    return this._right;
  }
  set right(v: number) {
    this._right.value = v;
    this._right.kind = 'set';
  }

  get bottom(): DimensionProp {
    if (this._align !== 'none') {
      return dim('dynamic', this._parentHeight - (this.top.value + this.height.value));
    }
    if (this._bottom.kind === 'dynamic' || !this.anchors.toBottom) {
      return dim('dynamic', this._parentHeight - (this._top.value + this.height.value));
    }
    return this._bottom;
  }
  set bottom(v: number) {
    this._bottom.value = v;
    this._bottom.kind = 'set';
  }

  // =====================
  // Align
  // =====================

  get align(): Align {
    return this._align;
  }
  set align(value: Align) {
    this._align = value;
  }

  // =====================
  // Parent / Children
  // =====================

  get parent(): View | null {
    return this._parent;
  }
  set parent(newParent: View | null) {
    if (this._parent === newParent) return;

    if (this._parent) {
      this._parent._removeChildInternal(this);
      if (this._el && this._el.parentElement) {
        this._el.parentElement.removeChild(this._el);
      }
    }

    this._parent = newParent;

    if (newParent) {
      newParent._addChildInternal(this);
    }
  }

  get children(): ReadonlyArray<View> {
    return this._children;
  }

  addChild(child: View): void {
    child.parent = this;
  }

  removeChild(child: View): void {
    child.parent = null;
  }

  private _addChildInternal(child: View): void {
    if (!this._children.includes(child)) {
      this._children.push(child);
    }
  }

  private _removeChildInternal(child: View): void {
    const idx = this._children.indexOf(child);
    if (idx !== -1) {
      this._children.splice(idx, 1);
    }
  }

  // =====================
  // Parent dimensions helper
  // =====================

  private get _parentWidth(): number {
    return this._parent ? this._parent.width.value : 0;
  }

  private get _parentHeight(): number {
    return this._parent ? this._parent.height.value : 0;
  }

  // =====================
  // Layout pass
  // =====================

  private _computeChildrenLayout(): void {
    const pw = this.width.value;
    const ph = this.height.value;

    let availLeft = 0;
    let availTop = 0;
    let availRight = pw;
    let availBottom = ph;

    for (const child of this._children) {
      if (child._align === 'none') {
        child._alignRect = null;
        continue;
      }

      const availWidth = availRight - availLeft;
      const availHeight = availBottom - availTop;

      switch (child._align) {
        case 'top':
          child._alignRect = {
            left: availLeft,
            top: availTop,
            width: availWidth,
            height: child._height.value,
          };
          availTop += child._height.value;
          break;

        case 'bottom':
          child._alignRect = {
            left: availLeft,
            top: availBottom - child._height.value,
            width: availWidth,
            height: child._height.value,
          };
          availBottom -= child._height.value;
          break;

        case 'left':
          child._alignRect = {
            left: availLeft,
            top: availTop,
            width: child._width.value,
            height: availHeight,
          };
          availLeft += child._width.value;
          break;

        case 'right':
          child._alignRect = {
            left: availRight - child._width.value,
            top: availTop,
            width: child._width.value,
            height: availHeight,
          };
          availRight -= child._width.value;
          break;

        case 'client':
          child._alignRect = {
            left: availLeft,
            top: availTop,
            width: availRight - availLeft,
            height: availBottom - availTop,
          };
          break;

        case 'center':
          child._alignRect = {
            left: availLeft + (availWidth - child._width.value) / 2,
            top: availTop + (availHeight - child._height.value) / 2,
            width: child._width.value,
            height: child._height.value,
          };
          break;
      }
    }
  }

  // =====================
  // Render
  // =====================

  render(): HTMLDivElement {
    if (!this._el) {
      this._el = document.createElement('div');
      if (this._name) {
        this._el.id = this._name;
      }
    }

    // Compute layout for children before rendering
    this._computeChildrenLayout();

    const el = this._el;

    // Position
    el.style.position = this._parent ? 'absolute' : 'relative';
    el.style.left = `${this.left.value}px`;
    el.style.top = `${this.top.value}px`;
    el.style.width = `${this.width.value}px`;
    el.style.height = `${this.height.value}px`;

    // Border
    el.style.boxSizing = 'border-box';
    if (this.borderWidth === 0 || this.borderStyle === 'none') {
      el.style.border = 'none';
    } else {
      el.style.borderWidth = `${this.borderWidth}px`;
      el.style.borderStyle = this.borderStyle;
      el.style.borderColor = this.borderColor;
    }

    // Overflow
    el.style.overflow = this.overflow;

    // Appearance
    el.style.backgroundColor = this.backgroundColor;
    el.style.opacity = String(this.opacity);

    // Visibility
    el.style.display = this.visible ? '' : 'none';

    // Disabled
    if (this._disabled) {
      el.style.pointerEvents = 'none';
      el.style.opacity = String(Math.min(this.opacity, 0.5));
    }

    // Render children
    for (const child of this._children) {
      const childEl = child.render();
      if (childEl.parentElement !== el) {
        el.appendChild(childEl);
      }
    }

    // Attach to parent DOM if needed
    if (this._parent && this._parent._el && el.parentElement !== this._parent._el) {
      this._parent._el.appendChild(el);
    }

    return el;
  }

  update(): void {
    this.render();
  }
}
