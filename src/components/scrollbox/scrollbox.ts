import './scrollbox.css';
import { View } from '../view';
import { ScrollBar } from '../scrollbar/scrollbar';
import type {
  ScrollMode,
  VerticalScrollPosition,
  HorizontalScrollPosition,
  ScrollBoxOptions,
  ScrollBoxScrollBarConfig,
  ScrollBarScheme,
  ScrollBarSize,
} from '../types';

type ScrollEventHandler = (x: number, y: number) => void;

export class ScrollBox extends View {
  // --- Config ---
  private _scroll: ScrollMode;
  private _verticalScroll: VerticalScrollPosition;
  private _horizontalScroll: HorizontalScrollPosition;
  private _sbTheme: string;
  private _sbScheme: ScrollBarScheme;
  private _sbSize: ScrollBarSize;
  private _sbHover: boolean;
  private _sbTooltip: boolean;
  private _sbConfigs: {
    hTop?: ScrollBoxScrollBarConfig;
    hBottom?: ScrollBoxScrollBarConfig;
    vLeft?: ScrollBoxScrollBarConfig;
    vRight?: ScrollBoxScrollBarConfig;
  };

  // --- Wheel / step ---
  wheelFactor: number = 1;
  altWheelHorizontal: boolean = true;
  private _scrollStep: number = 20;

  // --- Scroll state ---
  private _scrollX: number = 0;
  private _scrollY: number = 0;
  private _contentWidth: number = 0;
  private _contentHeight: number = 0;

  // --- ScrollBars ---
  private _hScrollTop: ScrollBar | null = null;
  private _hScrollBottom: ScrollBar | null = null;
  private _vScrollLeft: ScrollBar | null = null;
  private _vScrollRight: ScrollBar | null = null;

  // --- DOM ---
  private _rootEl: HTMLDivElement;
  private _topRow: HTMLDivElement;
  private _middleRow: HTMLDivElement;
  private _bottomRow: HTMLDivElement;
  private _contentClip: HTMLDivElement;
  private _contentEl: HTMLDivElement;
  private _cornerTL: HTMLDivElement | null = null;
  private _cornerTR: HTMLDivElement | null = null;
  private _cornerBL: HTMLDivElement | null = null;
  private _cornerBR: HTMLDivElement | null = null;

  // --- Events ---
  private _scrollListeners: Set<ScrollEventHandler> = new Set();

  constructor(parent?: View, options?: ScrollBoxOptions) {
    super(parent);

    const o = options ?? {};
    this._scroll = o.scroll ?? 'both';
    this._verticalScroll = o.verticalScroll ?? 'right';
    this._horizontalScroll = o.horizontalScroll ?? 'bottom';
    this._sbTheme = o.theme ?? 'default';
    this._sbScheme = o.scheme ?? 'light';
    this._sbSize = o.scrollBarSize ?? 'small';
    this._sbHover = o.scrollBarHover ?? false;
    this._sbTooltip = o.scrollBarTooltip ?? false;
    this._sbConfigs = {
      hTop: o.hScrollTopConfig,
      hBottom: o.hScrollBottomConfig,
      vLeft: o.vScrollLeftConfig,
      vRight: o.vScrollRightConfig,
    };
    this._scrollStep = o.scrollStep ?? 20;
    this.wheelFactor = o.wheelFactor ?? 1;
    this.altWheelHorizontal = o.altWheelHorizontal ?? true;
    this._contentWidth = o.contentWidth ?? 0;
    this._contentHeight = o.contentHeight ?? 0;

    // View properties
    this.borderWidth = o.borderWidth ?? 1;
    this.borderColor = o.borderColor ?? '#d0d0d0';
    this.borderStyle = o.borderStyle ?? 'solid';
    this.backgroundColor = o.backgroundColor ?? '#ffffff';
    this.opacity = o.opacity ?? 1;
    this.overflow = 'hidden';

    if (o.disabled) this.disabled = true;

    // Build internal DOM
    this._rootEl = this._div('scrollbox');
    this._topRow = this._div('scrollbox-top-row');
    this._middleRow = this._div('scrollbox-middle-row');
    this._bottomRow = this._div('scrollbox-bottom-row');
    this._contentClip = this._div('scrollbox-content-clip');
    this._contentEl = this._div('scrollbox-content');

    this._contentClip.appendChild(this._contentEl);
    this._rootEl.appendChild(this._topRow);
    this._rootEl.appendChild(this._middleRow);
    this._rootEl.appendChild(this._bottomRow);

    this._buildLayout();
    this._bindEvents();
  }

  // =====================
  // Public API
  // =====================

  get contentElement(): HTMLDivElement { return this._contentEl; }

  get hScrollTop(): ScrollBar | null { return this._hScrollTop; }
  get hScrollBottom(): ScrollBar | null { return this._hScrollBottom; }
  get vScrollLeft(): ScrollBar | null { return this._vScrollLeft; }
  get vScrollRight(): ScrollBar | null { return this._vScrollRight; }

  /** Corner elements where scrollbars meet. null if that corner doesn't exist. */
  get cornerTopLeft(): HTMLDivElement | null { return this._cornerTL; }
  get cornerTopRight(): HTMLDivElement | null { return this._cornerTR; }
  get cornerBottomLeft(): HTMLDivElement | null { return this._cornerBL; }
  get cornerBottomRight(): HTMLDivElement | null { return this._cornerBR; }

  get scrollX(): number { return this._scrollX; }
  set scrollX(v: number) {
    const max = Math.max(0, this._contentWidth - this._contentClip.clientWidth);
    this._scrollX = Math.max(0, Math.min(max, v));
    this._syncScrollBars();
    this._updateContentTransform();
    this._emitScroll();
  }

  get scrollY(): number { return this._scrollY; }
  set scrollY(v: number) {
    const max = Math.max(0, this._contentHeight - this._contentClip.clientHeight);
    this._scrollY = Math.max(0, Math.min(max, v));
    this._syncScrollBars();
    this._updateContentTransform();
    this._emitScroll();
  }

  get contentWidth(): number { return this._contentWidth; }
  set contentWidth(v: number) {
    this._contentWidth = v;
    this._updateScrollBarRanges();
  }

  get contentHeight(): number { return this._contentHeight; }
  set contentHeight(v: number) {
    this._contentHeight = v;
    this._updateScrollBarRanges();
  }

  get scrollStep(): number { return this._scrollStep; }
  set scrollStep(v: number) {
    this._scrollStep = v;
    if (this._hScrollTop) this._hScrollTop.step = v;
    if (this._hScrollBottom) this._hScrollBottom.step = v;
    if (this._vScrollLeft) this._vScrollLeft.step = v;
    if (this._vScrollRight) this._vScrollRight.step = v;
  }

  scrollTo(x: number, y: number): void {
    this.scrollX = x;
    this.scrollY = y;
  }

  scrollBy(dx: number, dy: number): void {
    if (this._scroll === 'none') return;
    const canH = this._scroll === 'horizontal' || this._scroll === 'both';
    const canV = this._scroll === 'vertical' || this._scroll === 'both';
    if (canH && dx !== 0) this.scrollX = this._scrollX + dx;
    if (canV && dy !== 0) this.scrollY = this._scrollY + dy;
  }

  onScroll(handler: ScrollEventHandler): this {
    this._scrollListeners.add(handler);
    return this;
  }

  offScroll(handler: ScrollEventHandler): this {
    this._scrollListeners.delete(handler);
    return this;
  }

  refresh(): void {
    this._updateScrollBarRanges();
    this._refreshScrollBars();
    this._updateContentTransform();
  }

  override destroy(): void {
    this._hScrollTop?.destroy();
    this._hScrollBottom?.destroy();
    this._vScrollLeft?.destroy();
    this._vScrollRight?.destroy();
    this._scrollListeners.clear();
    super.destroy();
  }

  // =====================
  // Internal DOM helpers
  // =====================

  private _div(className: string): HTMLDivElement {
    const el = document.createElement('div');
    el.className = className;
    return el;
  }

  private _makeCorner(sbSize: number): HTMLDivElement {
    const el = this._div('scrollbox-corner');
    el.style.width = `${sbSize}px`;
    el.style.height = `${sbSize}px`;
    return el;
  }

  // =====================
  // Layout
  // =====================

  private _sbPixelSize(): number {
    return this._sbSize === 'large' ? 28 : this._sbSize === 'medium' ? 20 : 14;
  }

  private _createScrollBar(kind: 'horizontal' | 'vertical', config?: ScrollBoxScrollBarConfig): ScrollBar {
    const sb = new ScrollBar({
      kind,
      theme: this._sbTheme,
      scheme: this._sbScheme,
      size: this._sbSize,
      hover: config?.hover ?? this._sbHover,
      showTooltip: config?.showTooltip ?? this._sbTooltip,
      showStartZone: config?.showStartZone,
      showEndZone: config?.showEndZone,
      min: 0,
      max: 0,
      value: 0,
    });
    sb.step = this._scrollStep;
    sb.wheelFactor = this.wheelFactor;
    return sb;
  }

  private _buildLayout(): void {
    const showH = this._scroll === 'horizontal' || this._scroll === 'both';
    const showV = this._scroll === 'vertical' || this._scroll === 'both';
    const sbPx = this._sbPixelSize();

    const hasTop = showH && (this._horizontalScroll === 'top' || this._horizontalScroll === 'both');
    const hasBottom = showH && (this._horizontalScroll === 'bottom' || this._horizontalScroll === 'both');
    const hasLeft = showV && (this._verticalScroll === 'left' || this._verticalScroll === 'both');
    const hasRight = showV && (this._verticalScroll === 'right' || this._verticalScroll === 'both');

    // Clear
    this._topRow.innerHTML = '';
    this._middleRow.innerHTML = '';
    this._bottomRow.innerHTML = '';
    this._cornerTL = null;
    this._cornerTR = null;
    this._cornerBL = null;
    this._cornerBR = null;

    // --- Top row ---
    if (hasTop) {
      if (hasLeft) {
        this._cornerTL = this._makeCorner(sbPx);
        this._topRow.appendChild(this._cornerTL);
      }
      this._hScrollTop = this._createScrollBar('horizontal', this._sbConfigs.hTop);
      this._hScrollTop.element.style.flex = '1';
      this._topRow.appendChild(this._hScrollTop.element);
      if (hasRight) {
        this._cornerTR = this._makeCorner(sbPx);
        this._topRow.appendChild(this._cornerTR);
      }
    }
    this._topRow.style.display = hasTop ? 'flex' : 'none';

    // --- Middle row ---
    if (hasLeft) {
      this._vScrollLeft = this._createScrollBar('vertical', this._sbConfigs.vLeft);
      this._vScrollLeft.element.style.height = '100%';
      this._middleRow.appendChild(this._vScrollLeft.element);
    }

    this._middleRow.appendChild(this._contentClip);

    if (hasRight) {
      this._vScrollRight = this._createScrollBar('vertical', this._sbConfigs.vRight);
      this._vScrollRight.element.style.height = '100%';
      this._middleRow.appendChild(this._vScrollRight.element);
    }

    // --- Bottom row ---
    if (hasBottom) {
      if (hasLeft) {
        this._cornerBL = this._makeCorner(sbPx);
        this._bottomRow.appendChild(this._cornerBL);
      }
      this._hScrollBottom = this._createScrollBar('horizontal', this._sbConfigs.hBottom);
      this._hScrollBottom.element.style.flex = '1';
      this._bottomRow.appendChild(this._hScrollBottom.element);
      if (hasRight) {
        this._cornerBR = this._makeCorner(sbPx);
        this._bottomRow.appendChild(this._cornerBR);
      }
    }
    this._bottomRow.style.display = hasBottom ? 'flex' : 'none';

    // --- Bind scrollbar change events ---
    const bindH = (sb: ScrollBar) => {
      sb.on('change', (v) => {
        this._scrollX = v;
        this._syncScrollBars(sb);
        this._updateContentTransform();
        this._emitScroll();
      });
    };
    const bindV = (sb: ScrollBar) => {
      sb.on('change', (v) => {
        this._scrollY = v;
        this._syncScrollBars(sb);
        this._updateContentTransform();
        this._emitScroll();
      });
    };

    if (this._hScrollTop) bindH(this._hScrollTop);
    if (this._hScrollBottom) bindH(this._hScrollBottom);
    if (this._vScrollLeft) bindV(this._vScrollLeft);
    if (this._vScrollRight) bindV(this._vScrollRight);

    // Prevent wheel on scrollbars from propagating to ScrollBox
    for (const sb of [this._hScrollTop, this._hScrollBottom, this._vScrollLeft, this._vScrollRight]) {
      if (sb) {
        this._on(sb.element, 'wheel', (e) => {
          e.stopPropagation();
        });
      }
    }
  }

  // =====================
  // Render override
  // =====================

  override render(): HTMLDivElement {
    const el = super.render();

    // Append internal DOM if not already there
    if (this._rootEl.parentElement !== el) {
      el.appendChild(this._rootEl);
    }

    // Make root fill the View and inherit background
    this._rootEl.style.width = '100%';
    this._rootEl.style.height = '100%';
    this._rootEl.style.backgroundColor = this.backgroundColor;

    this._updateScrollBarRanges();
    this._refreshScrollBars();
    this._updateContentTransform();

    return el;
  }

  // =====================
  // Scroll logic
  // =====================

  private _updateContentTransform(): void {
    this._contentEl.style.transform = `translate(${-this._scrollX}px, ${-this._scrollY}px)`;
  }

  private _syncScrollBars(source?: ScrollBar): void {
    // Sync horizontal scrollbars
    if (this._hScrollTop && this._hScrollTop !== source) {
      this._hScrollTop.value = this._scrollX;
    }
    if (this._hScrollBottom && this._hScrollBottom !== source) {
      this._hScrollBottom.value = this._scrollX;
    }
    // Sync vertical scrollbars
    if (this._vScrollLeft && this._vScrollLeft !== source) {
      this._vScrollLeft.value = this._scrollY;
    }
    if (this._vScrollRight && this._vScrollRight !== source) {
      this._vScrollRight.value = this._scrollY;
    }
  }

  private _updateScrollBarRanges(): void {
    const visW = this._contentClip.clientWidth;
    const visH = this._contentClip.clientHeight;
    const maxX = Math.max(0, this._contentWidth - visW);
    const maxY = Math.max(0, this._contentHeight - visH);
    const needH = maxX > 0;
    const needV = maxY > 0;

    for (const sb of [this._hScrollTop, this._hScrollBottom]) {
      if (sb) {
        sb.max = maxX;
        sb.value = this._scrollX;
        sb.element.style.display = needH ? '' : 'none';
      }
    }
    for (const sb of [this._vScrollLeft, this._vScrollRight]) {
      if (sb) {
        sb.max = maxY;
        sb.value = this._scrollY;
        sb.element.style.display = needV ? '' : 'none';
      }
    }

    // Hide/show corner pieces
    this._updateCornerVisibility(needH, needV);

    // Hide/show rows
    const hasTop = this._hScrollTop !== null;
    const hasBottom = this._hScrollBottom !== null;
    if (hasTop) this._topRow.style.display = needH ? 'flex' : 'none';
    if (hasBottom) this._bottomRow.style.display = needH ? 'flex' : 'none';
  }

  private _updateCornerVisibility(needH: boolean, needV: boolean): void {
    const show = needH && needV;
    if (this._cornerTL) this._cornerTL.style.display = show ? '' : 'none';
    if (this._cornerTR) this._cornerTR.style.display = show ? '' : 'none';
    if (this._cornerBL) this._cornerBL.style.display = show ? '' : 'none';
    if (this._cornerBR) this._cornerBR.style.display = show ? '' : 'none';
  }

  private _refreshScrollBars(): void {
    this._hScrollTop?.refresh();
    this._hScrollBottom?.refresh();
    this._vScrollLeft?.refresh();
    this._vScrollRight?.refresh();
  }

  private _emitScroll(): void {
    for (const fn of this._scrollListeners) {
      fn(this._scrollX, this._scrollY);
    }
  }

  // =====================
  // Events
  // =====================

  private _bindEvents(): void {
    // Wheel
    this._on(this._rootEl, 'wheel', (e) => {
      if (this._scroll === 'none') return;
      e.preventDefault();
      const amount = this._scrollStep * this.wheelFactor;
      const dx = e.deltaX !== 0 ? Math.sign(e.deltaX) * amount : 0;
      const dy = e.deltaY !== 0 ? Math.sign(e.deltaY) * amount : 0;

      const visW = this._contentClip.clientWidth;
      const visH = this._contentClip.clientHeight;
      const needH = this._contentWidth > visW;
      const needV = this._contentHeight > visH;
      const canH = (this._scroll === 'horizontal' || this._scroll === 'both') && needH;
      const canV = (this._scroll === 'vertical' || this._scroll === 'both') && needV;

      // Alt + wheel = horizontal scroll (when enabled and horizontal is available)
      if (this.altWheelHorizontal && e.altKey && canH && e.deltaX === 0) {
        this.scrollBy(dy, 0);
        return;
      }

      // If only horizontal overflow, convert vertical wheel to horizontal
      if (canH && !canV && e.deltaX === 0) {
        this.scrollBy(dy, 0);
        return;
      }

      this.scrollBy(dx, dy);
    }, { passive: false } as AddEventListenerOptions);

    // Keyboard
    const canH = this._scroll === 'horizontal' || this._scroll === 'both';
    const canV = this._scroll === 'vertical' || this._scroll === 'both';
    this._on(this._rootEl, 'keydown', (e) => {
      switch (e.key) {
        case 'ArrowUp':    if (canV) { e.preventDefault(); this.scrollBy(0, -20); } break;
        case 'ArrowDown':  if (canV) { e.preventDefault(); this.scrollBy(0, 20); } break;
        case 'ArrowLeft':  if (canH) { e.preventDefault(); this.scrollBy(-20, 0); } break;
        case 'ArrowRight': if (canH) { e.preventDefault(); this.scrollBy(20, 0); } break;
        case 'PageUp':     if (canV) { e.preventDefault(); this.scrollBy(0, -this._contentClip.clientHeight); } break;
        case 'PageDown':   if (canV) { e.preventDefault(); this.scrollBy(0, this._contentClip.clientHeight); } break;
        case 'Home':       if (canV) { e.preventDefault(); this.scrollTo(this._scrollX, 0); } break;
        case 'End':        if (canV) { e.preventDefault(); this.scrollTo(this._scrollX, this._contentHeight); } break;
      }
    });

    this._rootEl.tabIndex = -1;
    this._rootEl.style.outline = 'none';
  }
}
