import { ButtonView } from '../components/buttonview/buttonview';
import '../components/buttonview/buttonview-styles';
import '../components/hintview/hintview-styles';
import type { ScrollBarScheme } from '../components/types';
import { getThemeColors } from '../components/theme-colors';

export function buttonviewDemoPage(): string {
  return `
    <section class="page page-full">
      <h1>ButtonView Demo</h1>
      <nav>
        <a href="#/">Back to Home</a> |
        <a href="#/demo">View Demo</a> |
        <a href="#/scrollbar">ScrollBar Demo</a> |
        <a href="#/scrollbox">ScrollBox Demo</a> |
        <a href="#/hintview">HintView Demo</a>
      </nav>
      <div id="buttonview-demo" style="flex:1;min-height:0;overflow:hidden;"></div>
    </section>
  `;
}

export function initButtonviewDemo(): void {
  const container = document.getElementById('buttonview-demo');
  if (!container) return;

  Object.assign(container.style, {
    display: 'flex', flexDirection: 'column', backgroundColor: '#fff',
    overflow: 'auto',
  });

  let currentScheme: ScrollBarScheme = 'light';
  let currentTheme = 'default';
  const allBtns: ButtonView[] = [];

  // Controls bar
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
    for (const b of allBtns) b.destroy();
    allBtns.length = 0;
    content.innerHTML = '';
    buildDemos(content, currentScheme, currentTheme, allBtns);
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

function buildDemos(
  container: HTMLElement,
  scheme: ScrollBarScheme,
  theme: string,
  allBtns: ButtonView[],
): void {
  const colors = getThemeColors(theme, scheme);
  const bgColor = colors.pageBg;
  const labelColor = colors.textMuted;

  // ===== 1. Basic buttons =====
  const sec1 = addSection(container, 'Basic Buttons', labelColor, bgColor);
  const row1 = addRow(sec1);

  const btn1 = new ButtonView({ text: 'Simple Button', theme, scheme, parent: row1 });
  allBtns.push(btn1);

  const btn2 = new ButtonView({ text: 'No Border', theme, scheme, border: false, parent: row1 });
  allBtns.push(btn2);

  const btn3 = new ButtonView({ text: 'No Hover', theme, scheme, hover: false, parent: row1 });
  allBtns.push(btn3);

  const btn4 = new ButtonView({ text: 'Disabled', theme, scheme, disabled: true, parent: row1 });
  allBtns.push(btn4);

  // ===== 2. Sizes (small / medium / large) =====
  const sec2s = addSection(container, 'Sizes (small / medium / large)', labelColor, bgColor);
  const row2s = addRow(sec2s);

  for (const sz of ['small', 'medium', 'large'] as const) {
    const btn = new ButtonView({
      text: `Size: ${sz}`, theme, scheme, parent: row2s,
      size: sz,
      leftContent: makeIcon('★', scheme),
      showRight: false,
    });
    allBtns.push(btn);
  }

  // All sizes, text only
  for (const sz of ['small', 'medium', 'large'] as const) {
    const btn = new ButtonView({
      text: `${sz} text only`, theme, scheme, parent: row2s,
      size: sz,
      showLeft: false, showRight: false,
    });
    allBtns.push(btn);
  }

  // ===== 3. Explicit width/height & position =====
  const sec3p = addSection(container, 'Explicit Width / Height', labelColor, bgColor);
  const row3p = addRow(sec3p);

  const btnFixed1 = new ButtonView({
    text: '200×40', theme, scheme, parent: row3p,
    width: 200, height: 40,
    showLeft: false, showRight: false,
  });
  allBtns.push(btnFixed1);

  const btnFixed2 = new ButtonView({
    text: '120×60 large', theme, scheme, parent: row3p,
    width: 120, height: 60, size: 'large',
    leftContent: makeIcon('◀', scheme),
    rightContent: makeIcon('▶', scheme),
  });
  allBtns.push(btnFixed2);

  const btnFixed3 = new ButtonView({
    text: '80×24 small', theme, scheme, parent: row3p,
    width: 80, height: 24, size: 'small',
    showLeft: false, showRight: false,
  });
  allBtns.push(btnFixed3);

  // Absolute positioned demo
  const sec3abs = addSection(container, 'Absolute Positioning (left/top)', labelColor, bgColor);
  const absContainer = document.createElement('div');
  Object.assign(absContainer.style, {
    position: 'relative', height: '120px', margin: '12px 16px',
    border: `1px dashed ${scheme === 'dark' ? '#555' : '#ccc'}`,
    borderRadius: '4px',
  });
  sec3abs.appendChild(absContainer);

  const absBtn1 = new ButtonView({
    text: 'left:10 top:10', theme, scheme, parent: absContainer,
    left: 10, top: 10, showLeft: false, showRight: false, size: 'small',
  });
  allBtns.push(absBtn1);

  const absBtn2 = new ButtonView({
    text: 'left:200 top:50', theme, scheme, parent: absContainer,
    left: 200, top: 50, showLeft: false, showRight: false,
  });
  allBtns.push(absBtn2);

  const absBtn3 = new ButtonView({
    text: 'left:400 top:20 large', theme, scheme, parent: absContainer,
    left: 400, top: 20, size: 'large',
    leftContent: makeIcon('●', scheme), showRight: false,
  });
  allBtns.push(absBtn3);

  // ===== 4. Text overflow (ellipsis vs wrap) =====
  const sec4t = addSection(container, 'Text Overflow (ellipsis vs wrap)', labelColor, bgColor);
  const row4t = addRow(sec4t);

  const ellipsisBtn = new ButtonView({
    text: 'This is a very long button text that should be truncated with ellipsis', theme, scheme, parent: row4t,
    width: 200, showLeft: false, showRight: false,
  });
  allBtns.push(ellipsisBtn);

  const wrapBtn = new ButtonView({
    text: 'This is a very long button text that wraps to multiple lines', theme, scheme, parent: row4t,
    width: 200, wrapText: true, showLeft: false, showRight: false,
  });
  allBtns.push(wrapBtn);

  // ===== 5. With left/right icons =====
  const sec2 = addSection(container, 'Left / Right Content', labelColor, bgColor);
  const row2 = addRow(sec2);

  const btn5 = new ButtonView({
    text: 'Left Icon', theme, scheme, parent: row2,
    leftContent: makeIcon('◀', scheme),
  });
  allBtns.push(btn5);

  const btn6 = new ButtonView({
    text: 'Right Icon', theme, scheme, parent: row2,
    rightContent: makeIcon('▶', scheme),
    showLeft: false,
  });
  allBtns.push(btn6);

  const btn7 = new ButtonView({
    text: 'Both Icons', theme, scheme, parent: row2,
    leftContent: makeIcon('★', scheme),
    rightContent: makeIcon('→', scheme),
  });
  allBtns.push(btn7);

  const btn8 = new ButtonView({
    text: 'Text Only', theme, scheme, parent: row2,
    showLeft: false, showRight: false,
  });
  allBtns.push(btn8);

  // ===== 3. Text alignment =====
  const sec3 = addSection(container, 'Text Alignment', labelColor, bgColor);
  const row3 = addRow(sec3);

  for (const align of ['left', 'center', 'right'] as const) {
    const btn = new ButtonView({
      text: `Align: ${align}`, theme, scheme, parent: row3,
      textAlign: align, showLeft: false, showRight: false,
    });
    btn.element.style.width = '160px';
    allBtns.push(btn);
  }

  // ===== 4. Toggle buttons =====
  const sec4 = addSection(container, 'Toggle (push/release)', labelColor, bgColor);
  const row4 = addRow(sec4);

  const toggleBtn = new ButtonView({
    text: 'Toggle Me', theme, scheme, parent: row4,
    toggle: true, showLeft: false, showRight: false,
  });
  allBtns.push(toggleBtn);

  // Toggle with icon swap
  const toggleIcon = new ButtonView({
    text: 'Toggle Icons', theme, scheme, parent: row4,
    toggle: true,
    leftContent: makeIcon('✕', scheme),
    leftContentPushed: makeIcon('✓', scheme),
    rightContent: makeIcon('○', scheme),
    rightContentPushed: makeIcon('●', scheme),
  });
  allBtns.push(toggleIcon);

  // Status label
  const statusEl = document.createElement('span');
  statusEl.textContent = 'pushed: false';
  Object.assign(statusEl.style, { fontSize: '12px', color: labelColor });
  row4.appendChild(statusEl);

  toggleBtn.on('click', (e) => { statusEl.textContent = `pushed: ${e.pushed}`; });
  toggleIcon.on('click', (e) => { statusEl.textContent = `pushed: ${e.pushed}`; });

  // ===== 5. Custom widths =====
  const sec5 = addSection(container, 'Custom Left/Right Widths', labelColor, bgColor);
  const row5 = addRow(sec5);

  const btnW1 = new ButtonView({
    text: 'left: 40px', theme, scheme, parent: row5,
    leftContent: makeIcon('◀', scheme),
    leftWidth: 40, showRight: false,
  });
  allBtns.push(btnW1);

  const btnW2 = new ButtonView({
    text: 'right: 25%', theme, scheme, parent: row5,
    rightContent: makeIcon('▶', scheme),
    rightWidth: '25%', showLeft: false,
  });
  btnW2.element.style.width = '200px';
  allBtns.push(btnW2);

  // ===== 6. Focusable / Keyboard =====
  const sec6 = addSection(container, 'Focus & Keyboard (Tab to focus, Enter/Space to press)', labelColor, bgColor);
  const row6 = addRow(sec6);

  const focBtn = new ButtonView({
    text: 'Focusable (tab here)', theme, scheme, parent: row6,
    showLeft: false, showRight: false,
  });
  allBtns.push(focBtn);

  const noFocBtn = new ButtonView({
    text: 'Not focusable', theme, scheme, parent: row6,
    focusable: false, showLeft: false, showRight: false,
  });
  allBtns.push(noFocBtn);

  // ===== 7. Rotation =====
  const sec7 = addSection(container, 'Rotation', labelColor, bgColor);
  const row7 = addRow(sec7);
  Object.assign(row7.style, { gap: '40px', padding: '40px 16px', alignItems: 'center' });

  // Text only
  const btn0 = new ButtonView({
    text: '0°', theme, scheme, parent: row7,
    rotation: 0, showLeft: false, showRight: false,
  });
  allBtns.push(btn0);

  const btn90 = new ButtonView({
    text: '90°', theme, scheme, parent: row7,
    rotation: 90, showLeft: false, showRight: false,
    width: 32, height: 80,
  });
  allBtns.push(btn90);

  const btnN90 = new ButtonView({
    text: '-90°', theme, scheme, parent: row7,
    rotation: -90, showLeft: false, showRight: false,
    width: 32, height: 80,
  });
  allBtns.push(btnN90);

  // With left icon
  const btn0i = new ButtonView({
    text: 'Icon 0°', theme, scheme, parent: row7,
    rotation: 0, leftContent: makeIcon('★', scheme), showRight: false,
    width: 100, textAlign: 'left',
  });
  allBtns.push(btn0i);

  const btn90i = new ButtonView({
    text: 'Icon 90°', theme, scheme, parent: row7,
    rotation: 90, leftContent: makeIcon('★', scheme), showRight: false,
    width: 32, height: 100, textAlign: 'left',
  });
  allBtns.push(btn90i);

  const btnN90i = new ButtonView({
    text: 'Icon -90°', theme, scheme, parent: row7,
    rotation: -90, leftContent: makeIcon('★', scheme), showRight: false,
    width: 32, height: 100, textAlign: 'left',
  });
  allBtns.push(btnN90i);

  // With both icons
  const btn0both = new ButtonView({
    text: '0° both icons', theme, scheme, parent: row7,
    rotation: 0,
    leftContent: makeIcon('★', scheme),
    rightContent: makeIcon('▶', scheme),
    width: 120,
  });
  allBtns.push(btn0both);

  const btn90both = new ButtonView({
    text: '90° both icons', theme, scheme, parent: row7,
    rotation: 90,
    leftContent: makeIcon('★', scheme),
    rightContent: makeIcon('▶', scheme),
    width: 32, height: 120,
  });
  allBtns.push(btn90both);

  const btnN90both = new ButtonView({
    text: '-90° both icons', theme, scheme, parent: row7,
    rotation: -90,
    leftContent: makeIcon('★', scheme),
    rightContent: makeIcon('▶', scheme),
    width: 32, height: 120,
  });
  allBtns.push(btnN90both);

  // ===== 8. With HintView =====
  const sec8 = addSection(container, 'HintView Integration (hover)', labelColor, bgColor);
  const row8 = addRow(sec8);

  const hintBtn1 = new ButtonView({
    text: 'Hover for hint', theme, scheme, parent: row8,
    showLeft: false, showRight: false,
    hint: '<div style="padding:6px 10px;font-size:12px">Simple text hint</div>',
    hintAlignment: 'BottomCenter',
  });
  allBtns.push(hintBtn1);

  // Rich hint content
  const richHintContent = document.createElement('div');
  Object.assign(richHintContent.style, { padding: '8px', width: '200px' });
  const richTitle = document.createElement('div');
  richTitle.textContent = 'Button Info';
  Object.assign(richTitle.style, { fontSize: '13px', fontWeight: '700', marginBottom: '4px' });
  richHintContent.appendChild(richTitle);
  const richLine = document.createElement('div');
  richLine.textContent = 'This button has a rich hint.';
  Object.assign(richLine.style, { fontSize: '11px' });
  richHintContent.appendChild(richLine);

  const hintBtn2 = new ButtonView({
    text: 'Rich hint', theme, scheme, parent: row8,
    leftContent: makeIcon('ℹ', scheme),
    showRight: false,
    hint: richHintContent,
    hintAlignment: 'BottomLeft',
  });
  allBtns.push(hintBtn2);

  // Rotated button with hint
  const hintBtn3 = new ButtonView({
    text: '90° hint', theme, scheme, parent: row8,
    showLeft: false, showRight: false,
    rotation: 90, width: 32, height: 100,
    hint: '<div style="padding:6px 10px;font-size:12px">Hint on rotated button</div>',
  });
  Object.assign(hintBtn3.element.style, { marginLeft: '40px' });
  allBtns.push(hintBtn3);

  // ===== 9. Click event =====
  const sec9 = addSection(container, 'Click Event', labelColor, bgColor);
  const row9 = addRow(sec9);

  const clickLog = document.createElement('span');
  clickLog.textContent = 'Click a button...';
  Object.assign(clickLog.style, { fontSize: '12px', color: labelColor });

  const evtBtn1 = new ButtonView({
    text: 'Normal Click', theme, scheme, parent: row9,
    showLeft: false, showRight: false,
  });
  evtBtn1.on('click', (e) => { clickLog.textContent = `Normal clicked, pushed: ${e.pushed}`; });
  allBtns.push(evtBtn1);

  const evtBtn2 = new ButtonView({
    text: 'Toggle Click', theme, scheme, parent: row9,
    toggle: true, showLeft: false, showRight: false,
  });
  evtBtn2.on('click', (e) => { clickLog.textContent = `Toggle clicked, pushed: ${e.pushed}`; });
  allBtns.push(evtBtn2);

  row9.appendChild(clickLog);

  // ===== 10. Variants (semantic colors) =====
  const sec10v = addSection(container, 'Variants (semantic colors)', labelColor, bgColor);
  const row10v = addRow(sec10v);

  for (const v of ['default', 'primary', 'success', 'danger', 'warning', 'info'] as const) {
    const btn = new ButtonView({
      text: v, theme, scheme, parent: row10v,
      variant: v, showLeft: false, showRight: false,
      border: v !== 'default' ? false : true,
    });
    allBtns.push(btn);
  }

  // Variants with icons (white icons, no border)
  const row10v2 = addRow(sec10v);
  for (const v of ['primary', 'success', 'danger', 'warning', 'info'] as const) {
    const icons: Record<string, string> = {
      primary: '★', success: '✓', danger: '✕', warning: '★', info: 'ℹ',
    };
    const icon = makeIcon(icons[v], scheme);
    // Force white icon
    const svg = icon.querySelector('svg');
    if (svg) {
      const path = svg.querySelector('path');
      if (path) {
        if (path.getAttribute('fill') !== 'none') path.setAttribute('fill', '#fff');
        if (path.getAttribute('stroke') !== 'none') path.setAttribute('stroke', '#fff');
      }
    }
    const btn = new ButtonView({
      text: v, theme, scheme, parent: row10v2,
      variant: v, border: false,
      leftContent: icon,
      showRight: false,
    });
    allBtns.push(btn);
  }

  // ===== 11. Button styles (plain, round, dashed, circle) =====
  const sec11s = addSection(container, 'Button Styles (plain, round, dashed, circle)', labelColor, bgColor);

  // Plain
  const row11p = addRow(sec11s);
  const plainLabel = document.createElement('span');
  plainLabel.textContent = 'Plain:';
  Object.assign(plainLabel.style, { fontSize: '12px', color: labelColor, width: '50px' });
  row11p.appendChild(plainLabel);
  for (const v of ['default', 'primary', 'success', 'danger', 'warning', 'info'] as const) {
    const btn = new ButtonView({
      text: v, theme, scheme, parent: row11p,
      variant: v, plain: true, showLeft: false, showRight: false,
    });
    allBtns.push(btn);
  }

  // Round
  const row11r = addRow(sec11s);
  const roundLabel = document.createElement('span');
  roundLabel.textContent = 'Round:';
  Object.assign(roundLabel.style, { fontSize: '12px', color: labelColor, width: '50px' });
  row11r.appendChild(roundLabel);
  for (const v of ['default', 'primary', 'success', 'danger', 'warning', 'info'] as const) {
    const btn = new ButtonView({
      text: v, theme, scheme, parent: row11r,
      variant: v, round: true, showLeft: false, showRight: false,
      border: v !== 'default' ? false : true,
    });
    allBtns.push(btn);
  }

  // Dashed
  const row11d = addRow(sec11s);
  const dashedLabel = document.createElement('span');
  dashedLabel.textContent = 'Dashed:';
  Object.assign(dashedLabel.style, { fontSize: '12px', color: labelColor, width: '50px' });
  row11d.appendChild(dashedLabel);
  for (const v of ['default', 'primary', 'success', 'danger', 'warning', 'info'] as const) {
    const btn = new ButtonView({
      text: v, theme, scheme, parent: row11d,
      variant: v, dashed: true, plain: true, showLeft: false, showRight: false,
    });
    allBtns.push(btn);
  }

  // Circle (icon-only)
  const row11c = addRow(sec11s);
  const circleLabel = document.createElement('span');
  circleLabel.textContent = 'Circle:';
  Object.assign(circleLabel.style, { fontSize: '12px', color: labelColor, width: '50px' });
  row11c.appendChild(circleLabel);
  const circleIcons = ['★', '✓', '✕', '▶', '◀'];
  const circleVariants = ['primary', 'success', 'danger', 'warning', 'info'] as const;
  for (let ci = 0; ci < circleVariants.length; ci++) {
    const btn = new ButtonView({
      theme, scheme, parent: row11c,
      variant: circleVariants[ci], circle: true, border: false,
      showLeft: false, showRight: false,
      centerContent: makeWhiteIcon(circleIcons[ci]),
      width: 32, height: 32,
    });
    allBtns.push(btn);
  }

  // ===== 12. Icon-only buttons =====
  const sec10i = addSection(container, 'Icon Only (no text)', labelColor, bgColor);
  const row10i = addRow(sec10i);

  for (const icon of ['★', '◀', '▶', '✕', '✓']) {
    const btn = new ButtonView({
      theme, scheme, parent: row10i,
      showLeft: false, showRight: false,
      centerContent: makeIcon(icon, scheme),
      width: 32, height: 32,
    });
    allBtns.push(btn);
  }

  // Icon-only with sizes
  for (const sz of ['small', 'medium', 'large'] as const) {
    const preset = { small: 24, medium: 32, large: 40 };
    const btn = new ButtonView({
      theme, scheme, parent: row10i,
      showLeft: false, showRight: false,
      centerContent: makeIcon('★', scheme),
      size: sz,
      width: preset[sz], height: preset[sz],
    });
    allBtns.push(btn);
  }

  // ===== 11. Complex content =====
  const sec10 = addSection(container, 'Complex Content (buttons inside buttons)', labelColor, bgColor);
  const row10 = addRow(sec10);

  // Button with another button inside left section
  const outerBtn = new ButtonView({
    text: 'Outer Button', theme, scheme, parent: row10,
    showRight: false,
  });

  const innerBtn = new ButtonView({
    text: '▶', theme, scheme,
    showLeft: false, showRight: false, border: false,
  });
  Object.assign(innerBtn.element.style, { fontSize: '10px', padding: '2px 6px' });
  outerBtn.leftContent = innerBtn.element;

  allBtns.push(outerBtn, innerBtn);
}

// =====================
// Helpers
// =====================

const SVG_ICONS: Record<string, string> = {
  '◀': 'M10,2 L2,7 L10,12 Z',
  '▶': 'M2,2 L10,7 L2,12 Z',
  '★': 'M7,1 L8.8,5 L13,5.5 L9.8,8.2 L10.8,12.5 L7,10.2 L3.2,12.5 L4.2,8.2 L1,5.5 L5.2,5 Z',
  '→': 'M1,7 L9,7 M6,3 L10,7 L6,11',
  '✕': 'M3,3 L11,11 M11,3 L3,11',
  '✓': 'M2,7 L5,10 L11,3',
  '○': 'M7,2 A5,5 0 1,0 7,12 A5,5 0 1,0 7,2 Z',
  '●': 'M7,2 A5,5 0 1,0 7,12 A5,5 0 1,0 7,2 Z',
  'ℹ': 'M7,2 A5,5 0 1,0 7,12 A5,5 0 1,0 7,2 Z M7,4.5 L7,5.5 M7,6.5 L7,10',
};

function makeIcon(symbol: string, scheme: ScrollBarScheme): HTMLDivElement {
  const wrapper = document.createElement('div');
  Object.assign(wrapper.style, {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: '14px', height: '14px',
  });

  const path = SVG_ICONS[symbol];
  if (path) {
    const color = scheme === 'dark' ? '#ccc' : '#555';
    const fill = (symbol === '●' || symbol === '★') ? color : 'none';
    const stroke = fill === 'none' ? color : 'none';
    const strokeWidth = fill === 'none' ? '1.5' : '0';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 14 14');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.style.display = 'block';

    const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathEl.setAttribute('d', path);
    pathEl.setAttribute('fill', fill);
    pathEl.setAttribute('stroke', stroke);
    pathEl.setAttribute('stroke-width', strokeWidth);
    pathEl.setAttribute('stroke-linecap', 'round');
    pathEl.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(pathEl);

    wrapper.appendChild(svg);
  } else {
    // Fallback for unmapped symbols
    wrapper.textContent = symbol;
    Object.assign(wrapper.style, { fontSize: '12px' });
  }

  return wrapper;
}

function makeWhiteIcon(symbol: string): HTMLDivElement {
  const icon = makeIcon(symbol, 'light');
  const svg = icon.querySelector('svg');
  if (svg) {
    const path = svg.querySelector('path');
    if (path) {
      if (path.getAttribute('fill') !== 'none') path.setAttribute('fill', '#fff');
      if (path.getAttribute('stroke') !== 'none') path.setAttribute('stroke', '#fff');
    }
  }
  return icon;
}

function addSection(container: HTMLElement, title: string, labelColor: string, bgColor: string): HTMLDivElement {
  const section = document.createElement('div');
  Object.assign(section.style, {
    borderBottom: '1px solid #e2e8f0',
    backgroundColor: bgColor,
  });

  const titleEl = document.createElement('div');
  titleEl.textContent = title;
  Object.assign(titleEl.style, {
    fontSize: '13px', fontWeight: '600', color: labelColor,
    padding: '12px 16px 0',
  });
  section.appendChild(titleEl);
  container.appendChild(section);
  return section;
}

function addRow(section: HTMLDivElement): HTMLDivElement {
  const row = document.createElement('div');
  Object.assign(row.style, {
    display: 'flex', gap: '12px', alignItems: 'center',
    padding: '12px 16px', flexWrap: 'wrap',
  });
  section.appendChild(row);
  return row;
}
