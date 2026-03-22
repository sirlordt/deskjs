import { View } from '../components/view';
import { ScrollBox } from '../components/scrollbox/scrollbox';
import { getThemeColors } from '../components/theme-colors';
import '../components/scrollbar/scrollbar-styles';
import type { ScrollBarScheme, ScrollBarSize } from '../components/types';

export function scrollboxDemoPage(): string {
  return `
    <section class="page page-full">
      <h1>ScrollBox Demo</h1>
      <nav>
        <a href="#/">Back to Home</a> |
        <a href="#/demo">View Demo</a> |
        <a href="#/scrollbar">ScrollBar Demo</a>
      </nav>
      <div id="scrollbox-demo" style="flex:1;min-height:0;overflow:hidden;"></div>
    </section>
  `;
}

export function initScrollboxDemo(): void {
  const container = document.getElementById('scrollbox-demo');
  if (!container) return;

  Object.assign(container.style, {
    display: 'flex', flexDirection: 'column', backgroundColor: '#fff',
    overflow: 'auto',
  });

  // --- State ---
  let currentScheme: ScrollBarScheme = 'light';
  let currentTheme = 'default';
  const allBoxes: ScrollBox[] = [];

  // --- Controls bar ---
  const controls = document.createElement('div');
  Object.assign(controls.style, {
    display: 'flex', gap: '16px', alignItems: 'center',
    padding: '12px 16px', backgroundColor: '#f1f5f9',
    borderBottom: '2px solid #e2e8f0', flexShrink: '0',
  });

  const schemeLabel = document.createElement('label');
  schemeLabel.textContent = 'Scheme:';
  Object.assign(schemeLabel.style, { fontSize: '13px', fontWeight: '600', color: '#334155' });
  const schemeSelect = document.createElement('select');
  Object.assign(schemeSelect.style, { fontSize: '13px', padding: '4px 8px' });
  for (const s of ['light', 'dark']) {
    const opt = document.createElement('option');
    opt.value = s; opt.textContent = s;
    schemeSelect.appendChild(opt);
  }
  schemeSelect.value = currentScheme;

  const themeLabel = document.createElement('label');
  themeLabel.textContent = 'Theme:';
  Object.assign(themeLabel.style, { fontSize: '13px', fontWeight: '600', color: '#334155' });
  const themeSelect = document.createElement('select');
  Object.assign(themeSelect.style, { fontSize: '13px', padding: '4px 8px' });
  for (const t of ['default', 'win95', 'colorful']) {
    const opt = document.createElement('option');
    opt.value = t; opt.textContent = t;
    themeSelect.appendChild(opt);
  }
  themeSelect.value = currentTheme;

  controls.appendChild(schemeLabel);
  controls.appendChild(schemeSelect);
  controls.appendChild(themeLabel);
  controls.appendChild(themeSelect);
  container.appendChild(controls);

  const content = document.createElement('div');
  Object.assign(content.style, { flex: '1', overflow: 'auto', padding: '0' });
  container.appendChild(content);

  const rebuildAll = () => {
    allBoxes.forEach(b => b.destroy());
    allBoxes.length = 0;
    content.innerHTML = '';
    buildDemos(content, currentScheme, currentTheme, allBoxes);
    requestAnimationFrame(() => allBoxes.forEach(b => b.refresh()));
  };

  schemeSelect.addEventListener('change', () => {
    currentScheme = schemeSelect.value as ScrollBarScheme;
    rebuildAll();
  });
  themeSelect.addEventListener('change', () => {
    currentTheme = themeSelect.value;
    rebuildAll();
  });

  rebuildAll();
}

// =====================
// Build all demos
// =====================

function buildDemos(
  container: HTMLElement,
  scheme: ScrollBarScheme,
  theme: string,
  allBoxes: ScrollBox[],
): void {
  const sizes: ScrollBarSize[] = ['small', 'medium', 'large'];
  const tc = getThemeColors(theme, scheme);
  const bgColor = tc.contentBg;
  const boxBg = tc.surfaceBg;
  const boxBorder = tc.surfaceBorder;
  const labelColor = tc.textSecondary;
  const subLabelColor = tc.textMuted;

  for (const sz of sizes) {
    const section = document.createElement('div');
    Object.assign(section.style, {
      padding: '16px', borderBottom: '1px solid #e2e8f0',
      backgroundColor: bgColor,
    });

    const title = document.createElement('div');
    title.textContent = `Size: ${sz}`;
    Object.assign(title.style, { fontSize: '13px', fontWeight: '600', color: labelColor, marginBottom: '12px' });
    section.appendChild(title);

    const boxW = sz === 'large' ? 450 : sz === 'medium' ? 400 : 350;
    const boxH = 220;

    // --- Both scroll ---
    addRow(section, 'Both scroll (default)', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both' });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- Vertical only: left, right, both ---
    addRow(section, 'Vertical scroll (left / right / both)', subLabelColor, (row) => {
      for (const pos of ['left', 'right', 'both'] as const) {
        const sb = makeBox({ scheme, theme, sz, boxW: 180, boxH, boxBg, boxBorder, scroll: 'vertical', verticalScroll: pos });
        row.appendChild(sb.render());
        allBoxes.push(sb);

        const lbl = document.createElement('span');
        lbl.textContent = pos;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor, writingMode: 'vertical-rl' });
        row.appendChild(lbl);
      }
    });

    // --- Horizontal only: top, bottom, both ---
    addRow(section, 'Horizontal scroll (top / bottom / both)', subLabelColor, (row) => {
      row.style.flexDirection = 'column';
      row.style.alignItems = 'flex-start';
      for (const pos of ['top', 'bottom', 'both'] as const) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', gap: '8px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = pos;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor, width: '40px' });
        wrapper.appendChild(lbl);

        const sb = makeBox({ scheme, theme, sz, boxW, boxH: 70, boxBg, boxBorder, scroll: 'horizontal', horizontalScroll: pos, contentH: 50 });
        wrapper.appendChild(sb.render());
        allBoxes.push(sb);

        row.appendChild(wrapper);
      }
    });

    // --- All 4 scrollbars ---
    addRow(section, 'All 4 scrollbars (vertical: both + horizontal: both)', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both', verticalScroll: 'both', horizontalScroll: 'both' });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- 4 scrollbars with custom corners ---
    addRow(section, 'Custom corner content (4 scrollbars)', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both', verticalScroll: 'both', horizontalScroll: 'both' });
      const el = sb.render();

      const cornerStyle = {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '8px', fontWeight: 'bold',
        color: scheme === 'dark' ? '#94a3b8' : '#64748b',
      };

      if (sb.cornerTopLeft) {
        Object.assign(sb.cornerTopLeft.style, cornerStyle);
        sb.cornerTopLeft.style.backgroundColor = '#fecaca';
        sb.cornerTopLeft.textContent = 'TL';
      }
      if (sb.cornerTopRight) {
        Object.assign(sb.cornerTopRight.style, cornerStyle);
        sb.cornerTopRight.style.backgroundColor = '#bbf7d0';
        sb.cornerTopRight.textContent = 'TR';
      }
      if (sb.cornerBottomLeft) {
        Object.assign(sb.cornerBottomLeft.style, cornerStyle);
        sb.cornerBottomLeft.style.backgroundColor = '#bfdbfe';
        sb.cornerBottomLeft.textContent = 'BL';
      }
      if (sb.cornerBottomRight) {
        Object.assign(sb.cornerBottomRight.style, cornerStyle);
        sb.cornerBottomRight.style.backgroundColor = '#fde68a';
        sb.cornerBottomRight.textContent = 'BR';
      }

      row.appendChild(el);
      allBoxes.push(sb);
    });

    // --- Hover mode ---
    addRow(section, 'Hover mode scrollbars', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both', hover: true });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- 4 scrollbars + hover ---
    addRow(section, '4 scrollbars + hover', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both',
        verticalScroll: 'both', horizontalScroll: 'both', hover: true });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- 4 scrollbars + tooltip ---
    addRow(section, '4 scrollbars + tooltip', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both',
        verticalScroll: 'both', horizontalScroll: 'both', tooltip: true });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- Per-scrollbar config: hover only on right, tooltip only on bottom ---
    addRow(section, 'Per-scrollbar config (hover right, tooltip bottom)', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both',
        vRightConfig: { hover: true },
        hBottomConfig: { showTooltip: true },
      });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- No border ---
    addRow(section, 'No border (borderWidth: 0)', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both', borderW: 0 });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- Wheel factor on scrollbars ---
    addRow(section, 'Wheel factor (0.5x / 1x / 5x)', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';
      for (const wf of [0.5, 1, 5]) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = `${wf}x`;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const sb = makeBox({ scheme, theme, sz, boxW: 250, boxH: 180, boxBg, boxBorder, scroll: 'both',
          vRightConfig: { showTooltip: true },
          hBottomConfig: { showTooltip: true },
          wheelFactor: wf,
        });
        wrapper.appendChild(sb.render());
        allBoxes.push(sb);

        row.appendChild(wrapper);
      }
    });

    // --- Alt+Wheel horizontal ---
    addRow(section, 'Alt+Wheel horizontal (enabled / disabled)', subLabelColor, (row) => {
      for (const enabled of [true, false]) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = enabled ? 'Alt+Wheel = H scroll' : 'Alt+Wheel disabled';
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const sb = makeBox({ scheme, theme, sz, boxW: 250, boxH: 180, boxBg, boxBorder, scroll: 'both',
          altWheelHorizontal: enabled,
          vRightConfig: { showTooltip: true },
          hBottomConfig: { showTooltip: true },
        });
        wrapper.appendChild(sb.render());
        allBoxes.push(sb);
        row.appendChild(wrapper);
      }
    });

    // --- Auto-hide scrollbars ---
    addRow(section, 'Auto-hide (content fits = no scrollbar)', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';

      // Content fits both — no scrollbars
      const wrapper1 = document.createElement('div');
      Object.assign(wrapper1.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });
      const lbl1 = document.createElement('span');
      lbl1.textContent = 'fits both';
      Object.assign(lbl1.style, { fontSize: '10px', color: subLabelColor });
      wrapper1.appendChild(lbl1);
      const sb1 = makeBox({ scheme, theme, sz, boxW: 200, boxH: 150, boxBg, boxBorder, scroll: 'both', contentW: 100, contentH: 80 });
      wrapper1.appendChild(sb1.render());
      allBoxes.push(sb1);
      row.appendChild(wrapper1);

      // Content overflows only vertical — only vertical scrollbar
      const wrapper2 = document.createElement('div');
      Object.assign(wrapper2.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });
      const lbl2 = document.createElement('span');
      lbl2.textContent = 'overflow V only';
      Object.assign(lbl2.style, { fontSize: '10px', color: subLabelColor });
      wrapper2.appendChild(lbl2);
      const sb2 = makeBox({ scheme, theme, sz, boxW: 200, boxH: 150, boxBg, boxBorder, scroll: 'both', contentW: 100, contentH: 500 });
      wrapper2.appendChild(sb2.render());
      allBoxes.push(sb2);
      row.appendChild(wrapper2);

      // Content overflows only horizontal — only horizontal scrollbar
      const wrapper3 = document.createElement('div');
      Object.assign(wrapper3.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });
      const lbl3 = document.createElement('span');
      lbl3.textContent = 'overflow H only';
      Object.assign(lbl3.style, { fontSize: '10px', color: subLabelColor });
      wrapper3.appendChild(lbl3);
      const sb3 = makeBox({ scheme, theme, sz, boxW: 200, boxH: 150, boxBg, boxBorder, scroll: 'both', contentW: 600, contentH: 80 });
      wrapper3.appendChild(sb3.render());
      allBoxes.push(sb3);
      row.appendChild(wrapper3);

      // Content overflows both — both scrollbars
      const wrapper4 = document.createElement('div');
      Object.assign(wrapper4.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });
      const lbl4 = document.createElement('span');
      lbl4.textContent = 'overflow both';
      Object.assign(lbl4.style, { fontSize: '10px', color: subLabelColor });
      wrapper4.appendChild(lbl4);
      const sb4 = makeBox({ scheme, theme, sz, boxW: 200, boxH: 150, boxBg, boxBorder, scroll: 'both', contentW: 600, contentH: 500 });
      wrapper4.appendChild(sb4.render());
      allBoxes.push(sb4);
      row.appendChild(wrapper4);
    });

    // --- View child with nested View anchored ---
    addRow(section, 'View child (overflow) with nested View (right=30, bottom=20)', subLabelColor, (row) => {
      const sbox = new ScrollBox(undefined, {
        scroll: 'both',
        scheme,
        theme,
        scrollBarSize: sz,
        contentWidth: 600,
        contentHeight: 400,
        backgroundColor: boxBg,
        borderColor: boxBorder,
      });
      sbox.width = boxW;
      sbox.height = boxH;

      // Parent View inside scrollbox content
      const parentView = new View();
      parentView.name = 'parent-view';
      parentView.left = 0;
      parentView.top = 0;
      parentView.width = 600;
      parentView.height = 400;
      parentView.backgroundColor = scheme === 'dark' ? '#1e3a5f' : '#e0f2fe';
      parentView.borderColor = scheme === 'dark' ? '#2563eb' : '#93c5fd';
      parentView.borderWidth = 1;

      // Child View anchored to right=30, bottom=20
      const childView = new View(parentView);
      childView.name = 'child-view';
      childView.width = 120;
      childView.height = 80;
      childView.right = 30;
      childView.bottom = 20;
      childView.anchors = { toLeft: false, toTop: false, toRight: true, toBottom: true };
      childView.backgroundColor = scheme === 'dark' ? '#dc2626' : '#fca5a5';
      childView.borderColor = scheme === 'dark' ? '#b91c1c' : '#f87171';
      childView.borderWidth = 1;

      // Render View and append to scrollbox content
      const viewEl = parentView.render();
      sbox.contentElement.appendChild(viewEl);

      row.appendChild(sbox.render());
      allBoxes.push(sbox);
    });

    // --- No scroll (scroll: 'none') ---
    addRow(section, 'No scroll (scroll: none) — no scrollbars, no mouse/keyboard scroll', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'none' });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    // --- Custom background colors ---
    addRow(section, 'Background colors', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';
      const colors = [
        { bg: tc.surfaceBg, border: tc.surfaceBorder, label: 'Surface' },
        { bg: tc.contentBg, border: tc.surfaceBorder, label: 'Content' },
        { bg: tc.scrollTrackBg, border: tc.surfaceBorder, label: 'Track' },
        { bg: tc.scrollBtnBg, border: tc.surfaceBorder, label: 'Button' },
      ];
      for (const c of colors) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = c.label;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const sb = makeBox({ scheme, theme, sz, boxW: 180, boxH: 150, boxBg: c.bg, boxBorder: c.border, scroll: 'both' });
        wrapper.appendChild(sb.render());
        allBoxes.push(sb);
        row.appendChild(wrapper);
      }
    });

    // --- Disabled ---
    addRow(section, 'Disabled', subLabelColor, (row) => {
      const sb = makeBox({ scheme, theme, sz, boxW, boxH, boxBg, boxBorder, scroll: 'both', disabled: true });
      row.appendChild(sb.render());
      allBoxes.push(sb);
    });

    container.appendChild(section);
  }
}

// =====================
// Helpers
// =====================

interface MakeBoxOpts {
  scheme: ScrollBarScheme;
  theme: string;
  sz: ScrollBarSize;
  boxW: number;
  boxH: number;
  boxBg: string;
  boxBorder: string;
  scroll: 'none' | 'vertical' | 'horizontal' | 'both';
  verticalScroll?: 'left' | 'right' | 'both';
  horizontalScroll?: 'top' | 'bottom' | 'both';
  hover?: boolean;
  tooltip?: boolean;
  borderW?: number;
  disabled?: boolean;
  wheelFactor?: number;
  altWheelHorizontal?: boolean;
  contentW?: number;
  contentH?: number;
  hTopConfig?: { hover?: boolean; showTooltip?: boolean; showStartZone?: boolean; showEndZone?: boolean };
  hBottomConfig?: { hover?: boolean; showTooltip?: boolean; showStartZone?: boolean; showEndZone?: boolean };
  vLeftConfig?: { hover?: boolean; showTooltip?: boolean; showStartZone?: boolean; showEndZone?: boolean };
  vRightConfig?: { hover?: boolean; showTooltip?: boolean; showStartZone?: boolean; showEndZone?: boolean };
}

function makeBox(o: MakeBoxOpts): ScrollBox {
  const contentW = o.contentW ?? 800;
  const contentH = o.contentH ?? 600;

  const sb = new ScrollBox(undefined, {
    scroll: o.scroll,
    verticalScroll: o.verticalScroll,
    horizontalScroll: o.horizontalScroll,
    scheme: o.scheme,
    theme: o.theme,
    scrollBarSize: o.sz,
    scrollBarHover: o.hover,
    wheelFactor: o.wheelFactor,
    altWheelHorizontal: o.altWheelHorizontal,
    scrollBarTooltip: o.tooltip,
    hScrollTopConfig: o.hTopConfig,
    hScrollBottomConfig: o.hBottomConfig,
    vScrollLeftConfig: o.vLeftConfig,
    vScrollRightConfig: o.vRightConfig,
    contentWidth: contentW,
    contentHeight: contentH,
    backgroundColor: o.boxBg,
    borderColor: o.boxBorder,
    borderWidth: o.borderW,
    disabled: o.disabled,
  });
  sb.width = o.boxW;
  sb.height = o.boxH;

  // Fill with color grid
  const cols = Math.ceil(contentW / 50);
  const rows = Math.ceil(contentH / 50);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement('div');
      const hue = ((r * cols + c) * 17) % 360;
      Object.assign(cell.style, {
        position: 'absolute',
        left: `${c * 50}px`,
        top: `${r * 50}px`,
        width: '48px',
        height: '48px',
        backgroundColor: `hsl(${hue}, 60%, 70%)`,
        border: '1px solid rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '10px',
        color: '#333',
      });
      cell.textContent = `${c},${r}`;
      sb.contentElement.appendChild(cell);
    }
  }

  return sb;
}

function addRow(parent: HTMLElement, label: string, labelColor: string, build: (row: HTMLDivElement) => void): void {
  const lbl = document.createElement('div');
  lbl.textContent = label;
  Object.assign(lbl.style, { fontSize: '11px', color: labelColor, marginBottom: '6px' });
  parent.appendChild(lbl);

  const row = document.createElement('div');
  Object.assign(row.style, { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' });
  build(row);
  parent.appendChild(row);
}
