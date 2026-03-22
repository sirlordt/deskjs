import './default_scrollbar.css';
import './default_scrollbar_light.css';
import './default_scrollbar_dark.css';
import './win95_scrollbar.css';
import './win95_scrollbar_light.css';
import './win95_scrollbar_dark.css';
import type { ScrollBarKind, ScrollBarScheme, ScrollBarSize, ScrollBarOptions } from './types';

const THUMB_MIN_SIZE = 20;

export class ScrollBar {
  private _kind: ScrollBarKind;
  private _scheme: ScrollBarScheme;
  private _size: ScrollBarSize;
  private _theme: string;

  // --- Value ---
  private _min: number = 0;
  private _max: number = 100;
  private _value: number = 0;
  step: number = 1;
  pageStep: number = 10;

  // --- Thumb ---
  thumbFixedSize: number | null = null;
  showTooltip: boolean = false;

  // --- Behavior ---
  captureParentEvents: boolean = false;
  private _hover: boolean = false;

  // --- DOM ---
  private _el: HTMLDivElement;
  private _startEl: HTMLDivElement;
  private _decBtn: HTMLDivElement;
  private _trackEl: HTMLDivElement;
  private _thumbEl: HTMLDivElement;
  private _endEl: HTMLDivElement;
  private _incBtn: HTMLDivElement;
  private _tooltipEl: HTMLDivElement | null = null;

  // --- Events ---
  onChange: ((value: number) => void) | null = null;

  // --- Drag state ---
  private _dragging: boolean = false;
  private _dragStartPos: number = 0;
  private _dragStartValue: number = 0;

  constructor(options?: ScrollBarOptions) {
    const o = options ?? {};
    this._kind = o.kind ?? 'vertical';
    this._scheme = o.scheme ?? 'light';
    this._size = o.size ?? 'small';
    this._theme = o.theme ?? 'default';
    this._min = o.min ?? 0;
    this._max = o.max ?? 100;
    this._value = o.value ?? 0;
    this.step = o.step ?? 1;
    this.pageStep = o.pageStep ?? 10;
    this.thumbFixedSize = o.thumbFixedSize ?? null;
    this.showTooltip = o.showTooltip ?? false;
    this.captureParentEvents = o.captureParentEvents ?? false;

    // Build DOM
    this._el = this._div('scrollbar');
    this._startEl = this._div('scrollbar-start');
    this._decBtn = this._div('scrollbar-btn');
    this._trackEl = this._div('scrollbar-track');
    this._thumbEl = this._div('scrollbar-thumb');
    this._endEl = this._div('scrollbar-end');
    this._incBtn = this._div('scrollbar-btn');

    this._setIcons();

    this._startEl.appendChild(this._decBtn);
    this._trackEl.appendChild(this._thumbEl);
    this._endEl.appendChild(this._incBtn);
    this._el.appendChild(this._startEl);
    this._el.appendChild(this._trackEl);
    this._el.appendChild(this._endEl);

    this._el.tabIndex = 0;
    this._applyClasses();
    this._bindEvents();

    // Show/hide zones
    if (o.showStartZone === false) this._startEl.style.display = 'none';
    if (o.showEndZone === false) this._endEl.style.display = 'none';

    // Hover mode
    this._hover = o.hover ?? false;
    if (this._hover) {
      this._el.classList.add('hover-mode');
      this._bindHoverMode();
    }
  }

  // =====================
  // Public API
  // =====================

  get element(): HTMLDivElement { return this._el; }
  get trackElement(): HTMLDivElement { return this._trackEl; }
  get thumbElement(): HTMLDivElement { return this._thumbEl; }
  get startElement(): HTMLDivElement { return this._startEl; }
  get endElement(): HTMLDivElement { return this._endEl; }
  get decButtonElement(): HTMLDivElement { return this._decBtn; }
  get incButtonElement(): HTMLDivElement { return this._incBtn; }

  /** Set a CSS custom property on this scrollbar instance */
  setVar(name: string, value: string): void {
    this._el.style.setProperty(name, value);
  }

  /** Insert an element before the decrease button */
  insertBeforeDecBtn(el: HTMLElement): void {
    this._startEl.insertBefore(el, this._decBtn);
  }

  /** Insert an element after the increase button */
  insertAfterIncBtn(el: HTMLElement): void {
    this._endEl.appendChild(el);
  }

  get kind(): ScrollBarKind { return this._kind; }
  set kind(v: ScrollBarKind) {
    this._kind = v;
    this._setIcons();
    this._applyClasses();
  }

  get scheme(): ScrollBarScheme { return this._scheme; }
  set scheme(v: ScrollBarScheme) {
    this._scheme = v;
    this._applyClasses();
  }

  get size(): ScrollBarSize { return this._size; }
  set size(v: ScrollBarSize) {
    this._size = v;
    this._applyClasses();
    this._setIcons();
  }

  get theme(): string { return this._theme; }
  set theme(v: string) {
    this._theme = v;
    this._applyClasses();
  }

  get min(): number { return this._min; }
  set min(v: number) { this._min = v; this._updateThumb(); }

  get max(): number { return this._max; }
  set max(v: number) { this._max = v; this._updateThumb(); }

  get value(): number { return this._value; }
  set value(v: number) {
    const clamped = Math.max(this._min, Math.min(this._max, v));
    if (clamped !== this._value) {
      this._value = clamped;
      this._updateThumb();
      this.onChange?.(this._value);
    }
  }

  set showStartZone(v: boolean) { this._startEl.style.display = v ? '' : 'none'; }
  set showEndZone(v: boolean) { this._endEl.style.display = v ? '' : 'none'; }

  increase(amount?: number): void { this.value = this._value + (amount ?? this.step); }
  decrease(amount?: number): void { this.value = this._value - (amount ?? this.step); }

  refresh(): void { this._updateThumb(); }

  // =====================
  // Icons (SVG)
  // =====================

  private _triangle(direction: 'left' | 'right' | 'up' | 'down'): HTMLDivElement {
    const el = document.createElement('div');
    const px = this._size === 'large' ? 6 : this._size === 'medium' ? 4 : 3;
    const s = `${px}px`;
    const t = 'transparent';

    el.style.width = '0';
    el.style.height = '0';

    switch (direction) {
      case 'left':
        el.style.borderTop = `${s} solid ${t}`;
        el.style.borderBottom = `${s} solid ${t}`;
        el.style.borderRight = `${s} solid currentColor`;
        break;
      case 'right':
        el.style.borderTop = `${s} solid ${t}`;
        el.style.borderBottom = `${s} solid ${t}`;
        el.style.borderLeft = `${s} solid currentColor`;
        break;
      case 'up':
        el.style.borderLeft = `${s} solid ${t}`;
        el.style.borderRight = `${s} solid ${t}`;
        el.style.borderBottom = `${s} solid currentColor`;
        break;
      case 'down':
        el.style.borderLeft = `${s} solid ${t}`;
        el.style.borderRight = `${s} solid ${t}`;
        el.style.borderTop = `${s} solid currentColor`;
        break;
    }

    return el;
  }

  private _setIcons(): void {
    const isH = this._kind === 'horizontal';
    this._decBtn.replaceChildren(this._triangle(isH ? 'left' : 'up'));
    this._incBtn.replaceChildren(this._triangle(isH ? 'right' : 'down'));
  }

  // =====================
  // Internal
  // =====================

  private _div(className: string): HTMLDivElement {
    const el = document.createElement('div');
    el.className = className;
    return el;
  }

  private _applyClasses(): void {
    this._el.className = `scrollbar ${this._kind} ${this._size} ${this._theme} ${this._scheme}`;
    if (this._hover) this._el.classList.add('hover-mode');
  }

  private _updateThumb(): void {
    const range = this._max - this._min;
    if (range <= 0) return;

    const isH = this._kind === 'horizontal';
    const trackSize = isH ? this._trackEl.clientWidth : this._trackEl.clientHeight;
    if (trackSize <= 0) return;

    const hasStart = this._startEl.style.display !== 'none';
    const hasEnd = this._endEl.style.display !== 'none';
    const padStart = hasStart ? 0 : 2;
    const padEnd = hasEnd ? 0 : 2;
    const usable = trackSize - padStart - padEnd;

    let thumbSize: number;
    if (this.thumbFixedSize !== null) {
      thumbSize = this.thumbFixedSize;
    } else {
      thumbSize = Math.max(THUMB_MIN_SIZE, usable * (this.pageStep / (range + this.pageStep)));
    }

    const ratio = (this._value - this._min) / range;
    const thumbPos = padStart + ratio * (usable - thumbSize);

    if (isH) {
      this._thumbEl.style.left = `${Math.round(thumbPos)}px`;
      this._thumbEl.style.width = `${Math.round(thumbSize)}px`;
    } else {
      this._thumbEl.style.top = `${Math.round(thumbPos)}px`;
      this._thumbEl.style.height = `${Math.round(thumbSize)}px`;
    }
  }

  private _getThumbSize(trackSize: number): number {
    if (this.thumbFixedSize !== null) return this.thumbFixedSize;
    const hasStart = this._startEl.style.display !== 'none';
    const hasEnd = this._endEl.style.display !== 'none';
    const usable = trackSize - (hasStart ? 0 : 2) - (hasEnd ? 0 : 2);
    const range = this._max - this._min;
    return Math.max(THUMB_MIN_SIZE, usable * (this.pageStep / (range + this.pageStep)));
  }

  // =====================
  // Hover mode
  // =====================

  private _bindHoverMode(): void {
    this._el.addEventListener('mouseenter', () => {
      this._el.classList.add('hover-active');
      requestAnimationFrame(() => this._updateThumb());
    });
    this._el.addEventListener('mouseleave', () => {
      if (!this._dragging) {
        this._el.classList.remove('hover-active');
        requestAnimationFrame(() => this._updateThumb());
      }
    });
  }

  // =====================
  // Events
  // =====================

  private _bindEvents(): void {
    // Keyboard
    this._el.addEventListener('keydown', (e) => {
      switch (e.key) {
        case 'ArrowLeft': case 'ArrowUp':
          e.preventDefault(); this.decrease(); break;
        case 'ArrowRight': case 'ArrowDown':
          e.preventDefault(); this.increase(); break;
        case 'PageUp':
          e.preventDefault(); this.decrease(this.pageStep); break;
        case 'PageDown':
          e.preventDefault(); this.increase(this.pageStep); break;
        case 'Home':
          e.preventDefault(); this.value = this._min; break;
        case 'End':
          e.preventDefault(); this.value = this._max; break;
      }
    });

    // Wheel
    const wheelHandler = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 0) this.increase(this.step);
      else if (e.deltaY < 0) this.decrease(this.step);
    };
    this._el.addEventListener('wheel', wheelHandler, { passive: false });

    // Buttons
    this._decBtn.addEventListener('click', () => this.decrease());
    this._incBtn.addEventListener('click', () => this.increase());

    // Track click
    this._trackEl.addEventListener('mousedown', (e) => {
      if (e.target !== this._trackEl) return;
      const isH = this._kind === 'horizontal';
      const rect = this._trackEl.getBoundingClientRect();
      const click = isH ? (e.clientX - rect.left) : (e.clientY - rect.top);
      const trackSize = isH ? rect.width : rect.height;
      const thumbSize = this._getThumbSize(trackSize);
      const range = this._max - this._min;
      const thumbPos = ((this._value - this._min) / range) * (trackSize - thumbSize);
      if (click < thumbPos) this.decrease(this.pageStep);
      else if (click > thumbPos + thumbSize) this.increase(this.pageStep);
    });

    // Thumb drag
    this._thumbEl.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this._dragging = true;
      this._dragStartPos = this._kind === 'horizontal' ? e.clientX : e.clientY;
      this._dragStartValue = this._value;
      this._thumbEl.classList.add('dragging');

      const onMove = (me: MouseEvent) => {
        if (!this._dragging) return;
        const isH = this._kind === 'horizontal';
        const trackRect = this._trackEl.getBoundingClientRect();
        const trackSize = isH ? trackRect.width : trackRect.height;
        const thumbSize = this._getThumbSize(trackSize);
        const delta = (isH ? me.clientX : me.clientY) - this._dragStartPos;
        const range = this._max - this._min;
        const valueDelta = (delta / (trackSize - thumbSize)) * range;
        this.value = this._dragStartValue + valueDelta;
        if (this.showTooltip) this._showTooltipAt(me.clientX, me.clientY);
      };

      const onUp = (me: MouseEvent) => {
        this._dragging = false;
        this._thumbEl.classList.remove('dragging');
        this._hideTooltip();
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);

        // If mouse is outside scrollbar, remove hover-active
        if (this._hover) {
          const rect = this._el.getBoundingClientRect();
          const inside = me.clientX >= rect.left && me.clientX <= rect.right
                      && me.clientY >= rect.top && me.clientY <= rect.bottom;
          if (!inside) {
            this._el.classList.remove('hover-active');
            requestAnimationFrame(() => this._updateThumb());
          }
        }
      };

      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });

    // Tooltip on thumb hover
    this._thumbEl.addEventListener('mouseenter', (e) => {
      if (this.showTooltip && !this._dragging) {
        this._showTooltipAt(e.clientX, e.clientY);
      }
    });
    this._thumbEl.addEventListener('mousemove', (e) => {
      if (this.showTooltip && !this._dragging) {
        this._showTooltipAt(e.clientX, e.clientY);
      }
    });
    this._thumbEl.addEventListener('mouseleave', () => {
      if (!this._dragging) {
        this._hideTooltip();
      }
    });
  }

  // =====================
  // Tooltip
  // =====================

  private _showTooltipAt(x: number, y: number): void {
    if (!this._tooltipEl) {
      this._tooltipEl = document.createElement('div');
      this._tooltipEl.className = 'scrollbar-tooltip';
      document.body.appendChild(this._tooltipEl);
    }
    this._tooltipEl.textContent = `${Math.round(this._value)} / ${this._max}`;
    this._tooltipEl.style.display = '';

    // Measure tooltip size
    const tipW = this._tooltipEl.offsetWidth;
    const tipH = this._tooltipEl.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Default: right and above cursor
    let left = x + 12;
    let top = y - tipH - 4;

    // Flip horizontal if overflows right
    if (left + tipW > vw) left = x - tipW - 4;

    // Flip vertical if overflows top
    if (top < 0) top = y + 16;

    // Clamp to viewport
    left = Math.max(4, Math.min(left, vw - tipW - 4));
    top = Math.max(4, Math.min(top, vh - tipH - 4));

    this._tooltipEl.style.left = `${left}px`;
    this._tooltipEl.style.top = `${top}px`;
  }

  private _hideTooltip(): void {
    if (this._tooltipEl) this._tooltipEl.style.display = 'none';
  }
}
