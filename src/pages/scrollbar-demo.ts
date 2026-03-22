import { ScrollBar } from '../components/scrollbar/scrollbar';
import '../components/scrollbar/scrollbar-styles';
import type { ScrollBarScheme, ScrollBarSize } from '../components/types';

export function scrollbarDemoPage(): string {
  return `
    <section class="page page-full">
      <h1>ScrollBar Demo</h1>
      <nav>
        <a href="#/">Back to Home</a> |
        <a href="#/demo">View Demo</a> |
        <a href="#/scrollbox">ScrollBox Demo</a>
      </nav>
      <div id="scrollbar-demo" style="flex:1;min-height:0;overflow:hidden;"></div>
    </section>
  `;
}

export function initScrollbarDemo(): void {
  const container = document.getElementById('scrollbar-demo');
  if (!container) return;

  Object.assign(container.style, {
    display: 'flex', flexDirection: 'column', backgroundColor: '#fff',
    overflow: 'auto',
  });

  // --- State ---
  let currentScheme: ScrollBarScheme = 'light';
  let currentTheme = 'default';
  const allSbs: ScrollBar[] = [];

  // --- Controls bar ---
  const controls = document.createElement('div');
  Object.assign(controls.style, {
    display: 'flex', gap: '16px', alignItems: 'center',
    padding: '12px 16px', backgroundColor: '#f1f5f9',
    borderBottom: '2px solid #e2e8f0', flexShrink: '0',
  });

  // Scheme selector
  const schemeLabel = document.createElement('label');
  schemeLabel.textContent = 'Scheme:';
  Object.assign(schemeLabel.style, { fontSize: '13px', fontWeight: '600', color: '#334155' });
  const schemeSelect = document.createElement('select');
  Object.assign(schemeSelect.style, { fontSize: '13px', padding: '4px 8px' });
  for (const s of ['light', 'dark']) {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    schemeSelect.appendChild(opt);
  }
  schemeSelect.value = currentScheme;

  // Theme selector
  const themeLabel = document.createElement('label');
  themeLabel.textContent = 'Theme:';
  Object.assign(themeLabel.style, { fontSize: '13px', fontWeight: '600', color: '#334155' });
  const themeSelect = document.createElement('select');
  Object.assign(themeSelect.style, { fontSize: '13px', padding: '4px 8px' });
  for (const t of ['default', 'win95', 'colorful']) {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    themeSelect.appendChild(opt);
  }
  themeSelect.value = currentTheme;

  controls.appendChild(schemeLabel);
  controls.appendChild(schemeSelect);
  controls.appendChild(themeLabel);
  controls.appendChild(themeSelect);
  container.appendChild(controls);

  // --- Content area for demos ---
  const content = document.createElement('div');
  Object.assign(content.style, {
    flex: '1', overflow: 'auto', padding: '0',
  });
  container.appendChild(content);

  // --- Change handlers ---
  const rebuildAll = () => {
    allSbs.length = 0;
    content.innerHTML = '';
    buildDemos(content, currentScheme, currentTheme, allSbs);
    requestAnimationFrame(() => allSbs.forEach(sb => sb.refresh()));
  };

  schemeSelect.addEventListener('change', () => {
    currentScheme = schemeSelect.value as ScrollBarScheme;
    rebuildAll();
  });

  themeSelect.addEventListener('change', () => {
    currentTheme = themeSelect.value;
    rebuildAll();
  });

  // Initial build
  rebuildAll();
}

// =====================
// Build all demo sections
// =====================

function buildDemos(
  container: HTMLElement,
  scheme: ScrollBarScheme,
  theme: string,
  allSbs: ScrollBar[],
): void {
  const sizes: ScrollBarSize[] = ['small', 'medium', 'large'];
  const bgColor = scheme === 'dark' ? '#1e293b' : '#f8fafc';
  const labelColor = scheme === 'dark' ? '#94a3b8' : '#334155';
  const subLabelColor = scheme === 'dark' ? '#64748b' : '#94a3b8';

  for (const sz of sizes) {
    const vHeight = sz === 'large' ? '120px' : sz === 'medium' ? '100px' : '80px';
    const hWidth = '200px';

    const section = document.createElement('div');
    Object.assign(section.style, {
      padding: '16px', borderBottom: '1px solid #e2e8f0',
      backgroundColor: bgColor,
    });

    const title = document.createElement('div');
    title.textContent = `Size: ${sz}`;
    Object.assign(title.style, { fontSize: '13px', fontWeight: '600', color: labelColor, marginBottom: '12px' });
    section.appendChild(title);

    // --- Standard ---
    addRow(section, 'Standard', subLabelColor, (row) => {
      const h = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 40 }, hWidth);
      const v = sb({ kind: 'vertical', scheme, theme, size: sz, max: 100, value: 60 }, undefined, vHeight);
      row.appendChild(h.element); row.appendChild(v.element);
      allSbs.push(h, v);
    });

    // --- No buttons ---
    addRow(section, 'No buttons', subLabelColor, (row) => {
      const h = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 50, showStartZone: false, showEndZone: false }, hWidth);
      const v = sb({ kind: 'vertical', scheme, theme, size: sz, max: 100, value: 50, showStartZone: false, showEndZone: false }, undefined, vHeight);
      row.appendChild(h.element); row.appendChild(v.element);
      allSbs.push(h, v);
    });

    // --- Hover mode ---
    addRow(section, 'Hover mode', subLabelColor, (row) => {
      const h = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 40, hover: true }, hWidth);
      const v = sb({ kind: 'vertical', scheme, theme, size: sz, max: 100, value: 60, hover: true }, undefined, vHeight);
      row.appendChild(h.element); row.appendChild(v.element);
      allSbs.push(h, v);
    });

    // --- Hover mode + no buttons ---
    addRow(section, 'Hover mode + no buttons', subLabelColor, (row) => {
      const h = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 35, hover: true, showStartZone: false, showEndZone: false }, hWidth);
      const v = sb({ kind: 'vertical', scheme, theme, size: sz, max: 100, value: 55, hover: true, showStartZone: false, showEndZone: false }, undefined, vHeight);
      row.appendChild(h.element); row.appendChild(v.element);
      allSbs.push(h, v);
    });

    // --- Custom buttons ---
    addRow(section, 'Custom buttons (before/after)', subLabelColor, (row) => {
      const s = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 50, showTooltip: true }, '260px');
      const lineColor = scheme === 'light' ? '#555' : '#ccc';
      const btnSize = sz === 'large' ? '28px' : sz === 'medium' ? '20px' : '14px';
      const lineW = sz === 'large' ? '10px' : sz === 'medium' ? '8px' : '6px';
      const lineH = sz === 'large' ? '3px' : '2px';
      const crossH = lineW;
      const crossW = lineH;

      const before = document.createElement('div');
      before.className = 'scrollbar-btn';
      Object.assign(before.style, {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: btnSize, height: '100%', cursor: 'pointer',
      });
      const minusLine = document.createElement('div');
      Object.assign(minusLine.style, { width: lineW, height: lineH, backgroundColor: lineColor });
      before.appendChild(minusLine);
      before.addEventListener('click', () => s.decrease(10));
      s.insertBeforeDecBtn(before);

      const after = document.createElement('div');
      after.className = 'scrollbar-btn';
      Object.assign(after.style, {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: btnSize, height: '100%', cursor: 'pointer', position: 'relative',
      });
      const plusH = document.createElement('div');
      Object.assign(plusH.style, { width: lineW, height: lineH, backgroundColor: lineColor, position: 'absolute' });
      const plusV = document.createElement('div');
      Object.assign(plusV.style, { width: crossW, height: crossH, backgroundColor: lineColor, position: 'absolute' });
      after.appendChild(plusH);
      after.appendChild(plusV);
      after.addEventListener('click', () => s.increase(10));
      s.insertAfterIncBtn(after);

      row.appendChild(s.element);
      allSbs.push(s);
    });

    // --- Stacked buttons after (2 buttons after inc) ---
    addRow(section, 'Stacked after down/right (2 extra)', subLabelColor, (row) => {
      for (const kind of ['horizontal', 'vertical'] as const) {
        const w = kind === 'horizontal' ? '280px' : undefined;
        const h = kind === 'vertical' ? '150px' : undefined;
        const s = sb({ kind, scheme, theme, size: sz, max: 100, value: 50 }, w, h);

        for (let i = 0; i < 2; i++) {
          const btn = makeCustomBtn(sz, scheme, i === 0 ? 'square' : 'circle');
          btn.addEventListener('click', () => s.increase(5));
          s.insertAfterIncBtn(btn);
        }

        row.appendChild(s.element);
        allSbs.push(s);
      }
    });

    // --- Stacked buttons before (2 buttons before dec) ---
    addRow(section, 'Stacked before up/left (2 extra)', subLabelColor, (row) => {
      for (const kind of ['horizontal', 'vertical'] as const) {
        const w = kind === 'horizontal' ? '280px' : undefined;
        const h = kind === 'vertical' ? '150px' : undefined;
        const s = sb({ kind, scheme, theme, size: sz, max: 100, value: 50 }, w, h);

        for (let i = 0; i < 2; i++) {
          const btn = makeCustomBtn(sz, scheme, i === 0 ? 'circle' : 'square');
          btn.addEventListener('click', () => s.decrease(5));
          s.insertBeforeDecBtn(btn);
        }

        row.appendChild(s.element);
        allSbs.push(s);
      }
    });

    // --- Fixed thumb size ---
    addRow(section, 'Fixed thumb size', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';

      const thumbSizes = [
        { ts: 20, label: '20px' },
        { ts: 40, label: '40px' },
        { ts: '15%', label: '15%' },
        { ts: '30%', label: '30%' },
        { ts: '50%', label: '50%' },
      ];

      for (const t of thumbSizes) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = t.label;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const s = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 1000, value: 300, thumbSize: t.ts, showTooltip: true }, '160px');
        wrapper.appendChild(s.element);
        row.appendChild(wrapper);
        allSbs.push(s);
      }
    });

    // --- Fixed thumb size vertical ---
    addRow(section, 'Fixed thumb size (vertical)', subLabelColor, (row) => {
      const thumbSizes = [
        { ts: 20, label: '20px' },
        { ts: 40, label: '40px' },
        { ts: '15%', label: '15%' },
        { ts: '50%', label: '50%' },
      ];

      for (const t of thumbSizes) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = t.label;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const s = sb({ kind: 'vertical', scheme, theme, size: sz, max: 1000, value: 300, thumbSize: t.ts, showTooltip: true }, undefined, '120px');
        wrapper.appendChild(s.element);
        row.appendChild(wrapper);
        allSbs.push(s);
      }
    });

    // --- Different ranges ---
    addRow(section, 'Different ranges', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';
      for (const r of [20, 100, 1000, 10000]) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });
        const lbl = document.createElement('span');
        lbl.textContent = `max=${r}`;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);
        const s = sb({ kind: 'horizontal', scheme, theme, size: sz, max: r, value: r / 3, pageStep: 10 }, '160px');
        wrapper.appendChild(s.element);
        row.appendChild(wrapper);
        allSbs.push(s);
      }
    });

    // --- Different ranges, no buttons, tooltip ---
    addRow(section, 'Different ranges (no buttons, tooltip)', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';
      for (const r of [20, 100, 1000, 10000]) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });
        const lbl = document.createElement('span');
        lbl.textContent = `max=${r}`;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);
        const s = sb({ kind: 'horizontal', scheme, theme, size: sz, max: r, value: r / 3, pageStep: 10, showStartZone: false, showEndZone: false, showTooltip: true }, '160px');
        wrapper.appendChild(s.element);
        row.appendChild(wrapper);
        allSbs.push(s);
      }
    });

    // --- Custom min/max ranges ---
    addRow(section, 'Custom min/max (tooltip)', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';

      const ranges = [
        { min: 0, max: 100, value: 50, label: '0..100' },
        { min: -100, max: 100, value: 0, label: '-100..100' },
        { min: -50, max: 50, value: -25, label: '-50..50' },
        { min: 200, max: 500, value: 350, label: '200..500' },
      ];

      for (const r of ranges) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = r.label;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const s = sb({ kind: 'horizontal', scheme, theme, size: sz, min: r.min, max: r.max, value: r.value, showTooltip: true }, '160px');
        wrapper.appendChild(s.element);
        row.appendChild(wrapper);
        allSbs.push(s);
      }
    });

    // --- Tooltip color ranges ---
    addRow(section, 'Tooltip color by value (ranges)', subLabelColor, (row) => {
      const s = sb({
        kind: 'horizontal', scheme, theme, size: sz,
        min: 100, max: 500, value: 200, showTooltip: true,
        tooltipColors: [
          { from: 100, to: 250, bg: '#16a34a', bold: true },
          { from: 251, to: 350, bg: '#ea580c', bold: true },
          { from: 351, to: 500, bg: '#dc2626', bold: true },
        ],
      }, '300px');
      row.appendChild(s.element);
      allSbs.push(s);
    });

    // --- Tooltip color callback ---
    addRow(section, 'Tooltip color by callback (gradient)', subLabelColor, (row) => {
      const s = sb({
        kind: 'horizontal', scheme, theme, size: sz,
        min: 0, max: 100, value: 50, showTooltip: true,
        onTooltipColor: (value, min, max) => {
          const pct = (value - min) / (max - min);
          const r = Math.round(255 * pct);
          const g = Math.round(255 * (1 - pct));
          return { bg: `rgb(${r}, ${g}, 0)`, color: '#fff' };
        },
      }, '300px');
      row.appendChild(s.element);
      allSbs.push(s);
    });

    // --- Tooltip text-only color ---
    addRow(section, 'Tooltip text color only (no bg change)', subLabelColor, (row) => {
      const s = sb({
        kind: 'horizontal', scheme, theme, size: sz,
        min: 0, max: 100, value: 50, showTooltip: true,
        tooltipColors: [
          { from: 0, to: 33, color: '#16a34a', bold: true },
          { from: 34, to: 66, color: '#ea580c', bold: true },
          { from: 67, to: 100, color: '#dc2626', bold: true },
        ],
      }, '300px');
      row.appendChild(s.element);
      allSbs.push(s);
    });

    // --- Wheel factor ---
    addRow(section, 'Wheel factor (0.5x / 1x / 3x / 10x)', subLabelColor, (row) => {
      row.style.flexWrap = 'wrap';
      for (const wf of [0.5, 1, 3, 10]) {
        const wrapper = document.createElement('div');
        Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

        const lbl = document.createElement('span');
        lbl.textContent = `${wf}x`;
        Object.assign(lbl.style, { fontSize: '10px', color: subLabelColor });
        wrapper.appendChild(lbl);

        const s = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 50, wheelFactor: wf, showTooltip: true }, '150px');
        wrapper.appendChild(s.element);
        row.appendChild(wrapper);
        allSbs.push(s);
      }
    });

    // --- Disabled ---
    addRow(section, 'Disabled', subLabelColor, (row) => {
      const h = sb({ kind: 'horizontal', scheme, theme, size: sz, max: 100, value: 40, disabled: true }, hWidth);
      const v = sb({ kind: 'vertical', scheme, theme, size: sz, max: 100, value: 60, disabled: true }, undefined, vHeight);
      row.appendChild(h.element); row.appendChild(v.element);
      allSbs.push(h, v);
    });

    container.appendChild(section);
  }

  // --- Layout integration ---
  const layoutSection = document.createElement('div');
  Object.assign(layoutSection.style, {
    display: 'flex', flexDirection: 'column',
    borderTop: '2px solid #e2e8f0', height: '300px', flexShrink: '0',
    backgroundColor: bgColor,
  });

  const layoutTitle = document.createElement('div');
  layoutTitle.textContent = 'Layout integration';
  Object.assign(layoutTitle.style, {
    padding: '8px 16px', fontSize: '13px', fontWeight: '600',
    color: labelColor, backgroundColor: scheme === 'dark' ? '#0f172a' : '#f1f5f9',
  });
  layoutSection.appendChild(layoutTitle);

  const layoutBody = document.createElement('div');
  Object.assign(layoutBody.style, {
    flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0',
  });

  const hWrapper = document.createElement('div');
  Object.assign(hWrapper.style, { flex: '1', display: 'flex', minHeight: '0' });

  const contentArea = document.createElement('div');
  Object.assign(contentArea.style, {
    flex: '1', backgroundColor: scheme === 'dark' ? '#1e293b' : '#fafafa',
    overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#94a3b8', fontSize: '14px',
  });
  contentArea.textContent = 'Content area';

  const vScroll = new ScrollBar({ kind: 'vertical', scheme, theme, max: 200, value: 50, showTooltip: true, hover: true });
  Object.assign(vScroll.element.style, { height: '100%' });
  allSbs.push(vScroll);

  hWrapper.appendChild(contentArea);
  hWrapper.appendChild(vScroll.element);

  const bottomRow = document.createElement('div');
  Object.assign(bottomRow.style, { display: 'flex' });

  const hScroll = new ScrollBar({ kind: 'horizontal', scheme, theme, max: 300, value: 100, showTooltip: true, hover: true });
  Object.assign(hScroll.element.style, { flex: '1' });
  allSbs.push(hScroll);

  const corner = document.createElement('div');
  Object.assign(corner.style, { width: '14px', height: '14px', backgroundColor: 'transparent', flexShrink: '0' });

  bottomRow.appendChild(hScroll.element);
  bottomRow.appendChild(corner);

  layoutBody.appendChild(hWrapper);
  layoutBody.appendChild(bottomRow);
  layoutSection.appendChild(layoutBody);
  container.appendChild(layoutSection);
}

// =====================
// Helpers
// =====================

function sb(opts: ConstructorParameters<typeof ScrollBar>[0], width?: string, height?: string): ScrollBar {
  const s = new ScrollBar(opts);
  if (width) s.element.style.width = width;
  if (height) s.element.style.height = height;
  return s;
}

function makeCustomBtn(size: ScrollBarSize, scheme: ScrollBarScheme, icon: 'square' | 'circle'): HTMLDivElement {
  const btnPx = size === 'large' ? 28 : size === 'medium' ? 20 : 14;
  const iconPx = size === 'large' ? 8 : size === 'medium' ? 6 : 4;
  const color = scheme === 'light' ? '#555' : '#ccc';

  const btn = document.createElement('div');
  btn.className = 'scrollbar-btn';
  Object.assign(btn.style, {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: `${btnPx}px`, height: `${btnPx}px`, cursor: 'pointer',
  });

  const shape = document.createElement('div');
  Object.assign(shape.style, {
    width: `${iconPx}px`, height: `${iconPx}px`,
    backgroundColor: color,
    borderRadius: icon === 'circle' ? '50%' : '0',
  });
  btn.appendChild(shape);

  return btn;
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
