export type DimensionKind = 'set' | 'dynamic';

export interface DimensionProp {
  kind: DimensionKind;
  value: number;
}

export type Align = 'none' | 'left' | 'top' | 'right' | 'bottom' | 'center' | 'client';

export interface Anchors {
  toLeft: boolean;
  toTop: boolean;
  toRight: boolean;
  toBottom: boolean;
}

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export type ScrollBarKind = 'horizontal' | 'vertical';
export type ScrollBarScheme = 'dark' | 'light';
export type ScrollBarSize = 'small' | 'medium' | 'large';

export interface TooltipColorRange {
  from: number;
  to: number;
  bg?: string;
  color?: string;
  bold?: boolean;
}

export type TooltipColorFn = (value: number, min: number, max: number) => { bg?: string; color?: string; bold?: boolean } | null;

export interface ScrollBarOptions {
  kind?: ScrollBarKind;
  scheme?: ScrollBarScheme;
  size?: ScrollBarSize;
  theme?: string;
  min?: number;
  max?: number;
  value?: number;
  step?: number;
  pageStep?: number;
  thumbSize?: number | string | null;
  showTooltip?: boolean;
  captureParentEvents?: boolean;
  showStartZone?: boolean;
  showEndZone?: boolean;
  hover?: boolean;
  focusable?: boolean;
  disabled?: boolean;
  wheelFactor?: number;
  tooltipColors?: TooltipColorRange[];
  onTooltipColor?: TooltipColorFn;
}

export type ScrollMode = 'none' | 'vertical' | 'horizontal' | 'both';
export type VerticalScrollPosition = 'left' | 'right' | 'both';
export type HorizontalScrollPosition = 'top' | 'bottom' | 'both';

export interface ScrollBoxScrollBarConfig {
  hover?: boolean;
  showTooltip?: boolean;
  showStartZone?: boolean;
  showEndZone?: boolean;
}

// =====================
// HintView
// =====================

export type HintAlignment =
  | 'BottomLeft' | 'BottomCenter' | 'BottomRight'
  | 'RightTop'   | 'RightCenter'  | 'RightBottom'
  | 'TopLeft'    | 'TopCenter'    | 'TopRight'
  | 'LeftTop'    | 'LeftCenter'   | 'LeftBottom'
  | 'MouseCursor';

export type HintTrigger = 'hover' | 'click' | 'programmatic';

export type HintAnimation = 'fade' | 'none';

export interface HintViewOptions {
  anchor: HTMLElement;
  alignment?: HintAlignment;
  margin?: number;
  content?: HTMLElement | string;
  trigger?: HintTrigger | HintTrigger[];
  showDelay?: number;
  hideDelay?: number;
  animation?: HintAnimation;
  animationDuration?: number;
  arrow?: boolean;
  arrowSize?: number;
  marginMouseCursorX?: number;
  marginMouseCursorY?: number;
  borderRadius?: number;
  borderColor?: string;
  borderWidth?: number;
  theme?: string;
  scheme?: ScrollBarScheme;
  disabled?: boolean;
  name?: string;
}

// =====================
// ButtonView
// =====================

export type ButtonTextAlign = 'left' | 'center' | 'right';

export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonVariant = 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info';

export interface ButtonViewOptions {
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  size?: ButtonSize;
  text?: string;
  leftContent?: HTMLElement | string;
  rightContent?: HTMLElement | string;
  centerContent?: HTMLElement | string;
  leftContentPushed?: HTMLElement | string;
  rightContentPushed?: HTMLElement | string;
  textAlign?: ButtonTextAlign;
  leftWidth?: number | string;
  rightWidth?: number | string;
  showLeft?: boolean;
  showRight?: boolean;
  toggle?: boolean;
  variant?: ButtonVariant;
  plain?: boolean;
  round?: boolean;
  dashed?: boolean;
  circle?: boolean;
  wrapText?: boolean;
  border?: boolean;
  hover?: boolean;
  focusable?: boolean;
  rotation?: 0 | 90 | -90;
  theme?: string;
  scheme?: ScrollBarScheme;
  hint?: HTMLElement | string;
  hintAlignment?: HintAlignment;
  hintView?: import('./hintview/hintview').HintView;
  disabled?: boolean;
  visible?: boolean;
  parent?: HTMLElement;
  name?: string;
}

export interface ScrollBoxOptions {
  scroll?: ScrollMode;
  verticalScroll?: VerticalScrollPosition;
  horizontalScroll?: HorizontalScrollPosition;
  theme?: string;
  scheme?: ScrollBarScheme;
  scrollBarSize?: ScrollBarSize;
  scrollBarHover?: boolean;
  scrollBarTooltip?: boolean;
  hScrollTopConfig?: ScrollBoxScrollBarConfig;
  hScrollBottomConfig?: ScrollBoxScrollBarConfig;
  vScrollLeftConfig?: ScrollBoxScrollBarConfig;
  vScrollRightConfig?: ScrollBoxScrollBarConfig;
  scrollStep?: number;
  wheelFactor?: number;
  altWheelHorizontal?: boolean;
  contentWidth?: number;
  contentHeight?: number;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: string;
  backgroundColor?: string;
  opacity?: number;
  disabled?: boolean;
}
