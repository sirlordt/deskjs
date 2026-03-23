import type { ButtonViewOptions, ButtonTextAlign, ButtonSize, ButtonVariant, ScrollBarScheme, HintAlignment } from '../types';
import { HintView } from '../hintview/hintview';
import { getThemeColors } from '../theme-colors';

type ButtonEventName = 'click';
interface ButtonClickEvent { pushed: boolean }
type ButtonEventHandler = (event: ButtonClickEvent) => void;

const SIZE_PRESETS: Record<ButtonSize, { height: number; fontSize: number; iconZone: number; padding: string }> = {
  small:  { height: 24, fontSize: 11, iconZone: 24, padding: '2px 6px' },
  medium: { height: 32, fontSize: 13, iconZone: 32, padding: '4px 8px' },
  large:  { height: 40, fontSize: 15, iconZone: 40, padding: '6px 10px' },
};

export class ButtonView {
  // --- Position & size ---
  private _left: number | null;
  private _top: number | null;
  private _width: number | null;
  private _height: number | null;
  private _size: ButtonSize;

  // --- Config ---
  private _textAlign: ButtonTextAlign;
  private _leftWidth: number | string;
  private _rightWidth: number | string;
  private _showLeft: boolean;
  private _showRight: boolean;
  private _toggle: boolean;
  private _variant: ButtonVariant;
  private _plain: boolean;
  private _round: boolean;
  private _dashed: boolean;
  private _circle: boolean;
  private _border: boolean;
  private _hover: boolean;
  private _focusable: boolean;
  private _wrapText: boolean;
  private _rotation: number;
  private _theme: string;
  private _scheme: ScrollBarScheme;
  private _disabled: boolean = false;
  private _visible: boolean = true;
  private _name: string = '';

  // --- Toggle state ---
  private _pushed: boolean = false;

  // --- DOM ---
  private _el: HTMLButtonElement;
  private _innerWrap: HTMLDivElement;
  private _leftEl: HTMLDivElement;
  private _centerEl: HTMLDivElement;
  private _centerInner: HTMLSpanElement;
  private _rightEl: HTMLDivElement;

  // --- Content containers (normal + pushed) ---
  private _leftNormalEl: HTMLDivElement;
  private _leftPushedEl: HTMLDivElement | null = null;
  private _rightNormalEl: HTMLDivElement;
  private _rightPushedEl: HTMLDivElement | null = null;

  // --- HintView ---
  private _hint: HintView | null = null;
  private _hintOwned: boolean = false;

  // --- Event emitter ---
  private _listeners: Map<ButtonEventName, Set<ButtonEventHandler>> = new Map();

  // --- Cleanup ---
  private _cleanups: Array<() => void> = [];
  private _destroyed: boolean = false;

  constructor(options?: ButtonViewOptions) {
    const o = options ?? {};

    this._left = o.left ?? null;
    this._top = o.top ?? null;
    this._width = o.width ?? null;
    this._height = o.height ?? null;
    this._size = o.size ?? 'medium';

    this._textAlign = o.textAlign ?? 'center';
    this._leftWidth = o.leftWidth ?? SIZE_PRESETS[this._size].iconZone;
    this._rightWidth = o.rightWidth ?? SIZE_PRESETS[this._size].iconZone;
    this._showLeft = o.showLeft ?? true;
    this._showRight = o.showRight ?? true;
    this._toggle = o.toggle ?? false;
    this._variant = o.variant ?? 'default';
    this._plain = o.plain ?? false;
    this._round = o.round ?? false;
    this._dashed = o.dashed ?? false;
    this._circle = o.circle ?? false;
    this._border = o.border ?? true;
    this._hover = o.hover ?? true;
    this._focusable = o.focusable ?? true;
    this._wrapText = o.wrapText ?? false;
    this._rotation = o.rotation ?? 0;
    this._theme = o.theme ?? 'default';
    this._scheme = o.scheme ?? 'light';
    this._disabled = o.disabled ?? false;
    this._visible = o.visible ?? true;

    // Build DOM
    this._el = document.createElement('button');
    this._el.type = 'button';
    this._el.setAttribute('kind', 'button');
    if (!this._focusable) this._el.tabIndex = -1;

    // Left section
    this._leftEl = document.createElement('div');
    this._leftEl.className = 'buttonview-left';

    this._leftNormalEl = document.createElement('div');
    this._leftNormalEl.className = 'buttonview-left-normal';
    this._leftEl.appendChild(this._leftNormalEl);

    if (o.leftContentPushed !== undefined) {
      this._leftPushedEl = document.createElement('div');
      this._leftPushedEl.className = 'buttonview-left-pushed';
      this._leftPushedEl.style.display = 'none';
      this._setContent(this._leftPushedEl, o.leftContentPushed);
      this._leftEl.appendChild(this._leftPushedEl);
    }

    // Center section
    this._centerEl = document.createElement('div');
    this._centerEl.className = 'buttonview-center';
    this._centerInner = document.createElement('span');
    this._centerInner.className = 'buttonview-center-inner';
    this._centerEl.appendChild(this._centerInner);

    // Right section
    this._rightEl = document.createElement('div');
    this._rightEl.className = 'buttonview-right';

    this._rightNormalEl = document.createElement('div');
    this._rightNormalEl.className = 'buttonview-right-normal';
    this._rightEl.appendChild(this._rightNormalEl);

    if (o.rightContentPushed !== undefined) {
      this._rightPushedEl = document.createElement('div');
      this._rightPushedEl.className = 'buttonview-right-pushed';
      this._rightPushedEl.style.display = 'none';
      this._setContent(this._rightPushedEl, o.rightContentPushed);
      this._rightEl.appendChild(this._rightPushedEl);
    }

    this._innerWrap = document.createElement('div');
    this._innerWrap.className = 'buttonview-inner';
    this._innerWrap.appendChild(this._leftEl);
    this._innerWrap.appendChild(this._centerEl);
    this._innerWrap.appendChild(this._rightEl);
    this._el.appendChild(this._innerWrap);

    // Set content
    if (o.leftContent !== undefined) this._setContent(this._leftNormalEl, o.leftContent);
    if (o.rightContent !== undefined) this._setContent(this._rightNormalEl, o.rightContent);
    if (o.centerContent !== undefined) {
      this._setContent(this._centerInner, o.centerContent);
    } else if (o.text !== undefined) {
      this._centerInner.textContent = o.text;
    }

    // Apply name
    if (o.name) {
      this._name = o.name;
      this._el.id = o.name;
    }

    // Apply all visual state
    this._applyClasses();
    this._applyPosition();
    this._applySize();
    this._applyLayout();
    this._applyTextOverflow();
    this._applyRotation();
    this._applyVisibility();

    // Bind events
    this._bindEvents();

    // HintView
    if (o.hintView) {
      this._hint = o.hintView;
      this._hintOwned = false;
    } else if (o.hint !== undefined) {
      this._setupInternalHint(o.hint, o.hintAlignment);
    }

    // Attach to parent
    if (o.parent) {
      o.parent.appendChild(this._el);
    }
  }

  // =====================
  // Event emitter
  // =====================

  on(event: ButtonEventName, handler: ButtonEventHandler): this {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, new Set());
    }
    this._listeners.get(event)!.add(handler);
    return this;
  }

  off(event: ButtonEventName, handler: ButtonEventHandler): this {
    this._listeners.get(event)?.delete(handler);
    return this;
  }

  private _emit(event: ButtonEventName, data: ButtonClickEvent): void {
    this._listeners.get(event)?.forEach(fn => fn(data));
  }

  // =====================
  // Public API
  // =====================

  get element(): HTMLButtonElement { return this._el; }

  get left(): number | null { return this._left; }
  set left(v: number | null) { this._left = v; this._applyPosition(); }

  get top(): number | null { return this._top; }
  set top(v: number | null) { this._top = v; this._applyPosition(); }

  get width(): number | null { return this._width; }
  set width(v: number | null) { this._width = v; this._applyPosition(); this._applyTextOverflow(); }

  get height(): number | null { return this._height; }
  set height(v: number | null) { this._height = v; this._applyPosition(); }

  get size(): ButtonSize { return this._size; }
  set size(v: ButtonSize) {
    this._size = v;
    this._applySize();
    // Update icon zone widths if still at default
    this._leftWidth = SIZE_PRESETS[v].iconZone;
    this._rightWidth = SIZE_PRESETS[v].iconZone;
    this._applyLayout();
  }
  get leftElement(): HTMLDivElement { return this._leftEl; }
  get centerElement(): HTMLDivElement { return this._centerEl; }
  get rightElement(): HTMLDivElement { return this._rightEl; }
  get hintView(): HintView | null { return this._hint; }

  get text(): string { return this._centerInner.textContent ?? ''; }
  set text(v: string) { this._centerInner.textContent = v; }

  get textAlign(): ButtonTextAlign { return this._textAlign; }
  set textAlign(v: ButtonTextAlign) {
    this._textAlign = v;
    this._centerInner.style.textAlign = v;
  }

  get leftWidth(): number | string { return this._leftWidth; }
  set leftWidth(v: number | string) {
    this._leftWidth = v;
    this._leftEl.style.width = typeof v === 'number' ? `${v}px` : v;
  }

  get rightWidth(): number | string { return this._rightWidth; }
  set rightWidth(v: number | string) {
    this._rightWidth = v;
    this._rightEl.style.width = typeof v === 'number' ? `${v}px` : v;
  }

  get showLeft(): boolean { return this._showLeft; }
  set showLeft(v: boolean) {
    this._showLeft = v;
    this._leftEl.style.display = v ? '' : 'none';
  }

  get showRight(): boolean { return this._showRight; }
  set showRight(v: boolean) {
    this._showRight = v;
    this._rightEl.style.display = v ? '' : 'none';
  }

  get toggle(): boolean { return this._toggle; }
  set toggle(v: boolean) { this._toggle = v; }

  get variant(): ButtonVariant { return this._variant; }
  set variant(v: ButtonVariant) {
    this._variant = v;
    this._applyClasses();
    this._applyVariant();
  }

  get plain(): boolean { return this._plain; }
  set plain(v: boolean) { this._plain = v; this._applyClasses(); }

  get round(): boolean { return this._round; }
  set round(v: boolean) { this._round = v; this._applyClasses(); }

  get dashed(): boolean { return this._dashed; }
  set dashed(v: boolean) { this._dashed = v; this._applyClasses(); }

  get circle(): boolean { return this._circle; }
  set circle(v: boolean) { this._circle = v; this._applyClasses(); }

  get pushed(): boolean { return this._pushed; }
  set pushed(v: boolean) {
    this._pushed = v;
    this._el.classList.toggle('pushed', v);
    this._swapPushedContent();
  }

  get border(): boolean { return this._border; }
  set border(v: boolean) {
    this._border = v;
    this._el.classList.toggle('no-border', !v);
  }

  get hover(): boolean { return this._hover; }
  set hover(v: boolean) {
    this._hover = v;
    this._el.classList.toggle('no-hover', !v);
  }

  get focusable(): boolean { return this._focusable; }
  set focusable(v: boolean) {
    this._focusable = v;
    if (v) this._el.removeAttribute('tabindex');
    else this._el.tabIndex = -1;
  }

  get wrapText(): boolean { return this._wrapText; }
  set wrapText(v: boolean) {
    this._wrapText = v;
    this._applyTextOverflow();
  }

  get rotation(): number { return this._rotation; }
  set rotation(v: number) {
    this._rotation = v;
    this._applyPosition();
    this._applyRotation();
  }

  get theme(): string { return this._theme; }
  set theme(v: string) {
    this._theme = v;
    this._applyClasses();
    if (this._hint && this._hintOwned) this._hint.theme = v;
  }

  get scheme(): ScrollBarScheme { return this._scheme; }
  set scheme(v: ScrollBarScheme) {
    this._scheme = v;
    this._applyClasses();
    if (this._hint && this._hintOwned) this._hint.scheme = v;
  }

  get disabled(): boolean { return this._disabled; }
  set disabled(v: boolean) {
    this._disabled = v;
    this._el.disabled = v;
    this._el.classList.toggle('disabled', v);
  }

  get visible(): boolean { return this._visible; }
  set visible(v: boolean) {
    this._visible = v;
    this._applyVisibility();
  }

  get name(): string { return this._name; }
  set name(v: string) { this._name = v; this._el.id = v; }

  get leftContent(): HTMLElement | string | null {
    return this._leftNormalEl.firstChild as HTMLElement | null;
  }
  set leftContent(v: HTMLElement | string | null) {
    this._leftNormalEl.innerHTML = '';
    if (v !== null) this._setContent(this._leftNormalEl, v);
  }

  get rightContent(): HTMLElement | string | null {
    return this._rightNormalEl.firstChild as HTMLElement | null;
  }
  set rightContent(v: HTMLElement | string | null) {
    this._rightNormalEl.innerHTML = '';
    if (v !== null) this._setContent(this._rightNormalEl, v);
  }

  get centerContent(): HTMLElement | string | null {
    return this._centerInner.firstChild as HTMLElement | null;
  }
  set centerContent(v: HTMLElement | string | null) {
    this._centerInner.innerHTML = '';
    if (v !== null) this._setContent(this._centerInner, v);
  }

  set leftContentPushed(v: HTMLElement | string | null) {
    if (!this._leftPushedEl) {
      this._leftPushedEl = document.createElement('div');
      this._leftPushedEl.className = 'buttonview-left-pushed';
      this._leftPushedEl.style.display = this._pushed ? '' : 'none';
      this._leftEl.appendChild(this._leftPushedEl);
    }
    this._leftPushedEl.innerHTML = '';
    if (v !== null) this._setContent(this._leftPushedEl, v);
  }

  set rightContentPushed(v: HTMLElement | string | null) {
    if (!this._rightPushedEl) {
      this._rightPushedEl = document.createElement('div');
      this._rightPushedEl.className = 'buttonview-right-pushed';
      this._rightPushedEl.style.display = this._pushed ? '' : 'none';
      this._rightEl.appendChild(this._rightPushedEl);
    }
    this._rightPushedEl.innerHTML = '';
    if (v !== null) this._setContent(this._rightPushedEl, v);
  }

  // =====================
  // Destroy
  // =====================

  destroy(): void {
    if (this._destroyed) return;
    this._destroyed = true;

    if (this._hint && this._hintOwned) {
      this._hint.destroy();
    }

    for (const cleanup of this._cleanups) {
      cleanup();
    }
    this._cleanups.length = 0;

    if (this._el.parentNode) {
      this._el.parentNode.removeChild(this._el);
    }

    this._listeners.clear();
  }

  get isDestroyed(): boolean { return this._destroyed; }

  // =====================
  // Internal
  // =====================

  private _setContent(el: HTMLElement, content: HTMLElement | string): void {
    if (typeof content === 'string') {
      el.innerHTML = content;
    } else {
      el.appendChild(content);
    }
  }

  private _applyPosition(): void {
    const s = this._el.style;
    if (this._left !== null || this._top !== null) {
      s.position = 'absolute';
    }
    s.left = this._left !== null ? `${this._left}px` : '';
    s.top = this._top !== null ? `${this._top}px` : '';
    s.width = this._width !== null ? `${this._width}px` : '';
    s.height = this._height !== null ? `${this._height}px` : '';
  }

  private _applySize(): void {
    const preset = SIZE_PRESETS[this._size];
    this._el.style.fontSize = `${preset.fontSize}px`;
    this._centerEl.style.padding = preset.padding;
    if (this._height === null) {
      this._el.style.minHeight = `${preset.height}px`;
    }
  }

  private _applyClasses(): void {
    const cls = ['buttonview', this._theme, this._scheme];
    if (this._variant !== 'default') cls.push(`variant-${this._variant}`);
    if (this._plain) cls.push('is-plain');
    if (this._round) cls.push('is-round');
    if (this._dashed) cls.push('is-dashed');
    if (this._circle) cls.push('is-circle');
    if (!this._border) cls.push('no-border');
    if (!this._hover) cls.push('no-hover');
    if (this._disabled) cls.push('disabled');
    if (this._pushed) cls.push('pushed');
    this._el.className = cls.join(' ');
    this._el.setAttribute('kind', 'button');

    // Apply font from theme system
    const colors = getThemeColors(this._theme, this._scheme);
    this._el.style.setProperty('--btn-font-family', colors.fontFamily);
    this._el.style.setProperty('--btn-font-size', `${colors.fontSize}px`);
    this._el.style.setProperty('--btn-font-weight', `${colors.fontWeight}`);

    this._applyVariant();
  }

  private _applyVariant(): void {
    const colors = getThemeColors(this._theme, this._scheme);
    const v = this._variant;
    if (v === 'default') {
      this._el.style.setProperty('--btn-bg', colors.btnBg);
      this._el.style.setProperty('--btn-hover-bg', colors.btnHoverBg);
      this._el.style.setProperty('--btn-active-bg', colors.btnActiveBg);
      this._el.style.setProperty('--btn-pushed-bg', colors.btnPushedBg);
      this._el.style.setProperty('--btn-color', colors.btnColor);
      this._el.style.setProperty('--btn-hover-color', colors.btnHoverColor);
      this._el.style.setProperty('--btn-active-color', colors.btnActiveColor);
      this._el.style.setProperty('--btn-border-color', colors.btnBorderColor);
      this._el.style.setProperty('--btn-hover-border-color', colors.btnHoverBorderColor);
    } else {
      const map: Record<string, { bg: string; hover: string; color: string }> = {
        primary: { bg: colors.btnPrimaryBg, hover: colors.btnPrimaryHoverBg, color: colors.btnPrimaryColor },
        success: { bg: colors.btnSuccessBg, hover: colors.btnSuccessHoverBg, color: colors.btnSuccessColor },
        danger: { bg: colors.btnDangerBg, hover: colors.btnDangerHoverBg, color: colors.btnDangerColor },
        warning: { bg: colors.btnWarningBg, hover: colors.btnWarningHoverBg, color: colors.btnWarningColor },
        info: { bg: colors.btnInfoBg, hover: colors.btnInfoHoverBg, color: colors.btnInfoColor },
      };
      const vc = map[v];
      if (vc) {
        if (this._plain) {
          // Plain: subtle bg, colored text and border
          this._el.style.setProperty('--btn-bg', colors.fillColor);
          this._el.style.setProperty('--btn-hover-bg', vc.bg);
          this._el.style.setProperty('--btn-active-bg', vc.hover);
          this._el.style.setProperty('--btn-pushed-bg', vc.hover);
          this._el.style.setProperty('--btn-color', vc.bg);
          this._el.style.setProperty('--btn-hover-color', vc.color);
          this._el.style.setProperty('--btn-border-color', vc.hover);
          this._el.style.setProperty('--btn-hover-border-color', vc.bg);
        } else {
          // Solid: colored bg, white text
          this._el.style.setProperty('--btn-bg', vc.bg);
          this._el.style.setProperty('--btn-hover-bg', vc.hover);
          this._el.style.setProperty('--btn-active-bg', vc.hover);
          this._el.style.setProperty('--btn-pushed-bg', vc.hover);
          this._el.style.setProperty('--btn-color', vc.color);
          this._el.style.setProperty('--btn-hover-color', vc.color);
          this._el.style.setProperty('--btn-border-color', vc.bg);
          this._el.style.setProperty('--btn-hover-border-color', vc.hover);
        }
      }
    }
  }

  private _applyLayout(): void {
    const vertical = this._rotation === 90 || this._rotation === -90;
    const lw = typeof this._leftWidth === 'number' ? `${this._leftWidth}px` : this._leftWidth;
    const rw = typeof this._rightWidth === 'number' ? `${this._rightWidth}px` : this._rightWidth;

    // Left (becomes top in vertical)
    this._leftEl.style.width = vertical ? '' : lw;
    this._leftEl.style.height = vertical ? lw : '';
    this._leftEl.style.display = this._showLeft ? '' : 'none';

    // Center — text-align
    this._centerInner.style.textAlign = this._textAlign;

    // Reduce padding on sides adjacent to visible icon zones
    // In -90° (column-reverse) left is bottom and right is top
    if (vertical) {
      const topZone = this._rotation === 90 ? this._showLeft : this._showRight;
      const botZone = this._rotation === 90 ? this._showRight : this._showLeft;
      this._centerEl.style.paddingTop = topZone ? '1px' : '';
      this._centerEl.style.paddingBottom = botZone ? '1px' : '';
      this._centerEl.style.paddingLeft = '';
      this._centerEl.style.paddingRight = '';
    } else {
      this._centerEl.style.paddingLeft = this._showLeft ? '1px' : '';
      this._centerEl.style.paddingRight = this._showRight ? '1px' : '';
      this._centerEl.style.paddingTop = '';
      this._centerEl.style.paddingBottom = '';
    }


    // Right (becomes bottom in vertical)
    this._rightEl.style.width = vertical ? '' : rw;
    this._rightEl.style.height = vertical ? rw : '';
    this._rightEl.style.display = this._showRight ? '' : 'none';
  }

  private _applyTextOverflow(): void {
    const vertical = this._rotation === 90 || this._rotation === -90;
    const hasConstraint = vertical ? this._height !== null : this._width !== null;

    if (this._wrapText) {
      this._centerInner.style.whiteSpace = 'normal';
      this._centerInner.style.overflow = '';
      this._centerInner.style.textOverflow = '';
      this._centerInner.style.height = '';
    } else {
      this._centerInner.style.whiteSpace = 'nowrap';
      if (hasConstraint) {
        this._centerInner.style.overflow = 'hidden';
        this._centerInner.style.textOverflow = 'ellipsis';
        // In vertical mode, constrain height so ellipsis works on the inline axis
        this._centerInner.style.height = vertical ? '100%' : '';
      } else {
        this._centerInner.style.overflow = '';
        this._centerInner.style.textOverflow = '';
        this._centerInner.style.height = '';
      }
    }
  }

  private _applyRotation(): void {
    if (this._rotation === 0) {
      // Horizontal layout
      this._innerWrap.style.flexDirection = '';
      this._centerEl.style.width = '';
      this._centerInner.style.transform = '';
      this._centerInner.style.writingMode = '';
      this._leftEl.style.transform = '';
      this._rightEl.style.transform = '';
      return;
    }

    if (this._rotation === 90 || this._rotation === -90) {
      // 90°: left→top, right→bottom (column)
      // -90°: left→bottom, right→top (column-reverse)
      this._innerWrap.style.flexDirection = this._rotation === 90 ? 'column' : 'column-reverse';

      // Center must fill the width in vertical mode
      this._centerEl.style.width = '100%';

      // Rotate center text
      if (this._rotation === 90) {
        this._centerInner.style.writingMode = 'vertical-rl';
      } else {
        this._centerInner.style.writingMode = 'vertical-rl';
        this._centerInner.style.transform = 'rotate(180deg)';
      }

      // Rotate icons to match
      this._leftEl.style.transform = `rotate(${this._rotation}deg)`;
      this._rightEl.style.transform = `rotate(${this._rotation}deg)`;
    }
  }

  private _applyVisibility(): void {
    this._el.style.display = this._visible ? '' : 'none';
  }

  private _swapPushedContent(): void {
    if (this._leftPushedEl) {
      this._leftNormalEl.style.display = this._pushed ? 'none' : '';
      this._leftPushedEl.style.display = this._pushed ? '' : 'none';
    }
    if (this._rightPushedEl) {
      this._rightNormalEl.style.display = this._pushed ? 'none' : '';
      this._rightPushedEl.style.display = this._pushed ? '' : 'none';
    }
  }

  private _handleClick(): void {
    if (this._disabled) return;
    if (this._toggle) {
      this._pushed = !this._pushed;
      this._el.classList.toggle('pushed', this._pushed);
      this._swapPushedContent();
    }
    this._emit('click', { pushed: this._pushed });
  }

  private _addEvent<K extends keyof HTMLElementEventMap>(
    el: HTMLElement | Document,
    event: K,
    handler: (e: HTMLElementEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ): void {
    el.addEventListener(event, handler as EventListener, options);
    this._cleanups.push(() => el.removeEventListener(event, handler as EventListener, options));
  }

  private _bindEvents(): void {
    this._addEvent(this._el, 'click', () => {
      this._handleClick();
    });

    // Brief active flash on mousedown for visual feedback
    this._addEvent(this._el, 'mousedown', (e) => {
      if (!this._focusable) {
        e.preventDefault();
      }
      this._el.classList.add('is-active');
    });

    this._addEvent(this._el, 'mouseup', () => {
      this._el.classList.remove('is-active');
    });

    this._addEvent(this._el, 'mouseleave', () => {
      this._el.classList.remove('is-active');
    });
  }

  private _setupInternalHint(content: HTMLElement | string, alignment?: HintAlignment): void {
    this._hintOwned = true;
    this._hint = new HintView({
      anchor: this._el,
      content,
      alignment: alignment ?? 'BottomCenter',
      theme: this._theme,
      scheme: this._scheme,
      trigger: 'hover',
    });
  }
}
