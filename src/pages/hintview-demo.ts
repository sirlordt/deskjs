import { HintView } from '../components/hintview/hintview';
import '../components/hintview/hintview-styles';
import { View } from '../components/view';
import type { ScrollBarScheme, HintAlignment, HintTrigger } from '../components/types';

export function hintviewDemoPage(): string {
  return `
    <section class="page page-full">
      <h1>HintView Demo</h1>
      <nav>
        <a href="#/">Back to Home</a> |
        <a href="#/demo">View Demo</a> |
        <a href="#/scrollbar">ScrollBar Demo</a> |
        <a href="#/scrollbox">ScrollBox Demo</a>
      </nav>
      <div id="hintview-demo" style="flex:1;min-height:0;overflow:hidden;"></div>
    </section>
  `;
}

export function initHintviewDemo(): void {
  const container = document.getElementById('hintview-demo');
  if (!container) return;

  Object.assign(container.style, {
    display: 'flex', flexDirection: 'column', backgroundColor: '#fff',
    overflow: 'auto',
  });

  // --- State ---
  let currentScheme: ScrollBarScheme = 'light';
  let currentTheme = 'default';
  const allHints: HintView[] = [];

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
    opt.value = s; opt.textContent = s;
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
    opt.value = t; opt.textContent = t;
    themeSelect.appendChild(opt);
  }
  themeSelect.value = currentTheme;

  controls.appendChild(schemeLabel);
  controls.appendChild(schemeSelect);
  controls.appendChild(themeLabel);
  controls.appendChild(themeSelect);
  container.appendChild(controls);

  // --- Content area ---
  const content = document.createElement('div');
  Object.assign(content.style, {
    flex: '1', overflow: 'auto', padding: '0',
  });
  container.appendChild(content);

  // --- Change handlers ---
  const rebuildAll = () => {
    for (const h of allHints) h.destroy();
    allHints.length = 0;
    content.innerHTML = '';
    buildDemos(content, currentScheme, currentTheme, allHints);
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
// Build demos
// =====================

function buildDemos(
  container: HTMLElement,
  scheme: ScrollBarScheme,
  theme: string,
  allHints: HintView[],
): void {
  const bgColor = scheme === 'dark' ? '#1e293b' : '#f8fafc';
  const labelColor = scheme === 'dark' ? '#94a3b8' : '#334155';
  const subLabelColor = scheme === 'dark' ? '#64748b' : '#94a3b8';
  const btnBg = scheme === 'dark' ? '#334155' : '#e2e8f0';
  const btnColor = scheme === 'dark' ? '#e2e8f0' : '#1e293b';

  // ===== 1. All 13 Alignments =====
  const sec1 = addSection(container, 'All 13 Alignments (hover)', labelColor, bgColor);
  const alignGrid = document.createElement('div');
  Object.assign(alignGrid.style, {
    display: 'flex', flexWrap: 'wrap', gap: '12px', padding: '16px',
    justifyContent: 'center',
  });

  const alignments: HintAlignment[] = [
    'TopLeft', 'TopCenter', 'TopRight',
    'LeftTop', 'LeftCenter', 'LeftBottom',
    'RightTop', 'RightCenter', 'RightBottom',
    'BottomLeft', 'BottomCenter', 'BottomRight',
    'MouseCursor',
  ];

  for (const alignment of alignments) {
    const btn = makeBtn(alignment, btnBg, btnColor);
    Object.assign(btn.style, { minWidth: '110px' });
    alignGrid.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment, theme, scheme,
      content: hintText(alignment),
      trigger: 'hover',
      showDelay: 200, hideDelay: 150,
    });
    allHints.push(hint);
  }
  sec1.appendChild(alignGrid);

  // ===== 2. With Arrow =====
  const sec2 = addSection(container, 'With Arrow (hover)', labelColor, bgColor);
  const arrowGrid = document.createElement('div');
  Object.assign(arrowGrid.style, {
    display: 'flex', flexWrap: 'wrap', gap: '12px', padding: '16px',
    justifyContent: 'center',
  });

  for (const alignment of ['BottomCenter', 'TopCenter', 'RightCenter', 'LeftCenter'] as HintAlignment[]) {
    const btn = makeBtn(`Arrow ${alignment}`, btnBg, btnColor);
    arrowGrid.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment, theme, scheme,
      content: hintText(`Arrow → ${alignment}`),
      trigger: 'hover',
      arrow: true, arrowSize: 6,
      showDelay: 150, hideDelay: 100,
    });
    allHints.push(hint);
  }
  sec2.appendChild(arrowGrid);

  // ===== 3. Click trigger =====
  const sec3 = addSection(container, 'Click Trigger', labelColor, bgColor);
  const clickRow = document.createElement('div');
  Object.assign(clickRow.style, { display: 'flex', gap: '12px', padding: '16px', flexWrap: 'wrap' });

  for (const alignment of ['BottomCenter', 'RightCenter'] as HintAlignment[]) {
    const btn = makeBtn(`Click me (${alignment})`, btnBg, btnColor);
    clickRow.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment, theme, scheme,
      content: hintText('Click to close'),
      trigger: 'click',
      arrow: true,
      showDelay: 0, hideDelay: 0,
      animation: 'fade', animationDuration: 100,
    });
    allHints.push(hint);
  }
  sec3.appendChild(clickRow);

  // ===== 4. Programmatic trigger (with space below) =====
  const sec4 = addSection(container, 'Programmatic Trigger (1) — with space below', labelColor, bgColor);
  const prog1Row = document.createElement('div');
  Object.assign(prog1Row.style, {
    display: 'flex', gap: '12px', padding: '16px', alignItems: 'center',
    justifyContent: 'space-between',
  });

  // Left target
  const prog1LeftWrap = document.createElement('div');
  Object.assign(prog1LeftWrap.style, { display: 'flex', gap: '8px', alignItems: 'center' });

  const prog1TargetLeft = makeBtn('Target Left', btnBg, btnColor);
  prog1LeftWrap.appendChild(prog1TargetLeft);

  const prog1HintLeft = new HintView({
    anchor: prog1TargetLeft, alignment: 'BottomCenter', theme, scheme,
    content: hintText('Programmatic (left edge)'),
    trigger: 'programmatic',
    arrow: true,
    showDelay: 0, hideDelay: 0,
  });
  allHints.push(prog1HintLeft);

  const show1L = makeBtn('Show', '#16a34a', '#fff');
  show1L.addEventListener('click', () => prog1HintLeft.showImmediate());
  prog1LeftWrap.appendChild(show1L);

  const hide1L = makeBtn('Hide', '#dc2626', '#fff');
  hide1L.addEventListener('click', () => prog1HintLeft.hideImmediate());
  prog1LeftWrap.appendChild(hide1L);

  const toggle1L = makeBtn('Toggle', '#2563eb', '#fff');
  toggle1L.addEventListener('click', () => prog1HintLeft.toggle());
  prog1LeftWrap.appendChild(toggle1L);

  prog1Row.appendChild(prog1LeftWrap);

  // Right target
  const prog1RightWrap = document.createElement('div');
  Object.assign(prog1RightWrap.style, { display: 'flex', gap: '8px', alignItems: 'center' });

  const show1R = makeBtn('Show', '#16a34a', '#fff');
  const hide1R = makeBtn('Hide', '#dc2626', '#fff');
  const toggle1R = makeBtn('Toggle', '#2563eb', '#fff');
  prog1RightWrap.appendChild(show1R);
  prog1RightWrap.appendChild(hide1R);
  prog1RightWrap.appendChild(toggle1R);

  const prog1TargetRight = makeBtn('Target Right', btnBg, btnColor);
  prog1RightWrap.appendChild(prog1TargetRight);

  const prog1HintRight = new HintView({
    anchor: prog1TargetRight, alignment: 'BottomCenter', theme, scheme,
    content: hintText('This hint has longer text to force arrow realignment on the right edge'),
    trigger: 'programmatic',
    arrow: true,
    showDelay: 0, hideDelay: 0,
  });
  allHints.push(prog1HintRight);

  show1R.addEventListener('click', () => prog1HintRight.showImmediate());
  hide1R.addEventListener('click', () => prog1HintRight.hideImmediate());
  toggle1R.addEventListener('click', () => prog1HintRight.toggle());

  prog1Row.appendChild(prog1RightWrap);
  sec4.appendChild(prog1Row);

  // ===== 5. Combined triggers (hover + click) =====
  const sec5 = addSection(container, 'Combined Triggers (hover + click)', labelColor, bgColor);
  const combRow = document.createElement('div');
  Object.assign(combRow.style, { display: 'flex', gap: '12px', padding: '16px' });

  const combBtn = makeBtn('Hover or Click', btnBg, btnColor);
  combRow.appendChild(combBtn);

  const combHint = new HintView({
    anchor: combBtn, alignment: 'BottomCenter', theme, scheme,
    content: hintText('Works with hover AND click'),
    trigger: ['hover', 'click'],
    arrow: true,
  });
  allHints.push(combHint);
  sec5.appendChild(combRow);

  // ===== 6. Animation: fade vs none =====
  const sec6 = addSection(container, 'Animation: fade vs none', labelColor, bgColor);
  const animRow = document.createElement('div');
  Object.assign(animRow.style, { display: 'flex', gap: '16px', padding: '16px' });

  for (const anim of ['fade', 'none'] as const) {
    const btn = makeBtn(`animation: ${anim}`, btnBg, btnColor);
    animRow.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment: 'BottomCenter', theme, scheme,
      content: hintText(`${anim} animation`),
      trigger: 'hover',
      animation: anim,
      animationDuration: anim === 'fade' ? 300 : 0,
      showDelay: 0, hideDelay: 0,
    });
    allHints.push(hint);
  }
  sec6.appendChild(animRow);

  // ===== 7. Different delays =====
  const sec7 = addSection(container, 'Show/Hide Delays', labelColor, bgColor);
  const delayRow = document.createElement('div');
  Object.assign(delayRow.style, { display: 'flex', gap: '12px', padding: '16px', flexWrap: 'wrap' });

  const delays = [
    { show: 0, hide: 0, label: '0/0ms' },
    { show: 300, hide: 200, label: '300/200ms' },
    { show: 800, hide: 500, label: '800/500ms' },
    { show: 0, hide: 1000, label: '0/1000ms' },
  ];

  for (const d of delays) {
    const btn = makeBtn(d.label, btnBg, btnColor);
    delayRow.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment: 'BottomCenter', theme, scheme,
      content: hintText(`show: ${d.show}ms, hide: ${d.hide}ms`),
      trigger: 'hover',
      showDelay: d.show, hideDelay: d.hide,
    });
    allHints.push(hint);
  }
  sec7.appendChild(delayRow);

  // ===== 8. Different margins =====
  const sec8 = addSection(container, 'Margin (distance from anchor)', labelColor, bgColor);
  const marginRow = document.createElement('div');
  Object.assign(marginRow.style, { display: 'flex', gap: '16px', padding: '16px', flexWrap: 'wrap' });

  for (const m of [0, 4, 8, 16, 32]) {
    const btn = makeBtn(`margin: ${m}px`, btnBg, btnColor);
    marginRow.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment: 'BottomCenter', theme, scheme,
      content: hintText(`${m}px from anchor`),
      trigger: 'hover',
      margin: m,
      showDelay: 100, hideDelay: 100,
    });
    allHints.push(hint);
  }
  sec8.appendChild(marginRow);

  // ===== 9. Arrow sizes =====
  const sec9 = addSection(container, 'Arrow Sizes', labelColor, bgColor);
  const arrowSizeRow = document.createElement('div');
  Object.assign(arrowSizeRow.style, { display: 'flex', gap: '16px', padding: '16px', flexWrap: 'wrap' });

  for (const as of [4, 6, 8, 12]) {
    const btn = makeBtn(`arrow: ${as}px`, btnBg, btnColor);
    arrowSizeRow.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment: 'BottomCenter', theme, scheme,
      content: hintText(`Arrow size: ${as}px`),
      trigger: 'hover',
      arrow: true, arrowSize: as,
      showDelay: 100, hideDelay: 100,
    });
    allHints.push(hint);
  }
  sec9.appendChild(arrowSizeRow);

  // ===== 10. Border styling =====
  const sec10 = addSection(container, 'Border Styling', labelColor, bgColor);
  const borderRow = document.createElement('div');
  Object.assign(borderRow.style, { display: 'flex', gap: '16px', padding: '16px', flexWrap: 'wrap' });

  const borderConfigs = [
    { bw: 1, br: 4, bc: undefined, label: 'Default' },
    { bw: 2, br: 8, bc: '#2563eb', label: '2px blue r8' },
    { bw: 0, br: 0, bc: undefined, label: 'No border' },
    { bw: 3, br: 12, bc: '#dc2626', label: '3px red r12' },
  ];

  for (const cfg of borderConfigs) {
    const btn = makeBtn(cfg.label, btnBg, btnColor);
    borderRow.appendChild(btn);

    const hint = new HintView({
      anchor: btn, alignment: 'BottomCenter', theme, scheme,
      content: hintText(cfg.label),
      trigger: 'hover',
      borderWidth: cfg.bw, borderRadius: cfg.br,
      borderColor: cfg.bc,
      showDelay: 100, hideDelay: 100,
    });
    allHints.push(hint);
  }
  sec10.appendChild(borderRow);

  // ===== 11. Rich content (complex View layout) =====
  const sec11 = addSection(container, 'Rich Content (complex View layout)', labelColor, bgColor);
  const richRow = document.createElement('div');
  Object.assign(richRow.style, { display: 'flex', gap: '16px', padding: '16px' });

  const richBtn = makeBtn('Hover for rich hint', btnBg, btnColor);
  richRow.appendChild(richBtn);

  // Build complex layout: [Icon] Title / Content lines
  const richContent = document.createElement('div');
  Object.assign(richContent.style, { width: '240px', padding: '10px' });

  // Header row: icon + title
  const headerRow = document.createElement('div');
  Object.assign(headerRow.style, {
    display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px',
  });

  // Icon (colored square with a symbol)
  const iconView = new View();
  iconView.backgroundColor = scheme === 'dark' ? '#3b82f6' : '#2563eb';
  iconView.borderStyle = 'none';
  iconView.borderWidth = 0;
  const iconEl = iconView.render();
  Object.assign(iconEl.style, {
    position: 'relative', width: '28px', height: '28px',
    borderRadius: '6px', flexShrink: '0',
  });
  const iconText = document.createElement('div');
  iconText.textContent = '!';
  Object.assign(iconText.style, {
    position: 'absolute', inset: '0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '16px', fontWeight: '700', color: '#fff',
  });
  iconEl.appendChild(iconText);
  headerRow.appendChild(iconEl);

  // Title
  const titleEl = document.createElement('div');
  titleEl.textContent = 'Component Info';
  Object.assign(titleEl.style, { fontSize: '13px', fontWeight: '700' });
  headerRow.appendChild(titleEl);

  richContent.appendChild(headerRow);

  // Separator
  const sep = document.createElement('div');
  Object.assign(sep.style, {
    height: '1px', marginBottom: '8px',
    backgroundColor: scheme === 'dark' ? '#555' : '#ddd',
  });
  richContent.appendChild(sep);

  // Content lines
  const lines = ['Status: Active', 'Version: 1.2.3'];
  for (const line of lines) {
    const lineEl = document.createElement('div');
    lineEl.textContent = line;
    Object.assign(lineEl.style, { fontSize: '12px', marginBottom: '4px' });
    richContent.appendChild(lineEl);
  }

  const richHint = new HintView({
    anchor: richBtn, alignment: 'BottomCenter', theme, scheme,
    content: richContent,
    trigger: 'hover',
    arrow: true,
    borderWidth: 1,
    showDelay: 200, hideDelay: 200,
  });
  allHints.push(richHint);

  // Spacer to push right button to the edge
  const richSpacer = document.createElement('div');
  richSpacer.style.flex = '1';
  richRow.appendChild(richSpacer);

  // Right-edge button (same rich content)
  const richBtnRight = makeBtn('Rich hint (right edge)', btnBg, btnColor);
  richRow.appendChild(richBtnRight);

  const richContent2 = document.createElement('div');
  Object.assign(richContent2.style, { width: '240px', padding: '10px' });

  const headerRow2 = document.createElement('div');
  Object.assign(headerRow2.style, {
    display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px',
  });

  const iconView2 = new View();
  iconView2.backgroundColor = scheme === 'dark' ? '#dc2626' : '#ef4444';
  iconView2.borderStyle = 'none';
  iconView2.borderWidth = 0;
  const iconEl2 = iconView2.render();
  Object.assign(iconEl2.style, {
    position: 'relative', width: '28px', height: '28px',
    borderRadius: '6px', flexShrink: '0',
  });
  const iconText2 = document.createElement('div');
  iconText2.textContent = '⚠';
  Object.assign(iconText2.style, {
    position: 'absolute', inset: '0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '14px', color: '#fff',
  });
  iconEl2.appendChild(iconText2);
  headerRow2.appendChild(iconEl2);

  const titleEl2 = document.createElement('div');
  titleEl2.textContent = 'Warning Details';
  Object.assign(titleEl2.style, { fontSize: '13px', fontWeight: '700' });
  headerRow2.appendChild(titleEl2);
  richContent2.appendChild(headerRow2);

  const sep2 = document.createElement('div');
  Object.assign(sep2.style, {
    height: '1px', marginBottom: '8px',
    backgroundColor: scheme === 'dark' ? '#555' : '#ddd',
  });
  richContent2.appendChild(sep2);

  for (const line of ['Memory usage: 87%', 'CPU load: High']) {
    const lineEl = document.createElement('div');
    lineEl.textContent = line;
    Object.assign(lineEl.style, { fontSize: '12px', marginBottom: '4px' });
    richContent2.appendChild(lineEl);
  }

  const richHint2 = new HintView({
    anchor: richBtnRight, alignment: 'BottomCenter', theme, scheme,
    content: richContent2,
    trigger: 'hover',
    arrow: true,
    borderWidth: 1,
    showDelay: 200, hideDelay: 200,
  });
  allHints.push(richHint2);

  sec11.appendChild(richRow);

  // ===== 12. Closable hint (with [x] button) =====
  const sec12c = addSection(container, 'Closable Hint (click to open, [x] to close)', labelColor, bgColor);
  const closableRow = document.createElement('div');
  Object.assign(closableRow.style, { display: 'flex', gap: '16px', padding: '16px' });

  const closableBtn = makeBtn('Click to open hint', btnBg, btnColor);
  closableRow.appendChild(closableBtn);

  // Build content with close button
  const closableContent = document.createElement('div');
  Object.assign(closableContent.style, { width: '240px', padding: '10px', position: 'relative' });

  // Close [x] button top-right
  const closeBtn = document.createElement('div');
  closeBtn.textContent = '✕';
  Object.assign(closeBtn.style, {
    position: 'absolute', top: '10px', right: '10px',
    width: '20px', height: '20px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '12px', fontWeight: '700', color: '#fff',
    backgroundColor: '#dc2626', borderRadius: '4px',
    cursor: 'pointer', userSelect: 'none',
    lineHeight: '1',
  });
  closableContent.appendChild(closeBtn);

  // Header row: icon + title
  const closableHeader = document.createElement('div');
  Object.assign(closableHeader.style, {
    display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px',
    paddingRight: '24px',
  });

  const closableIcon = new View();
  closableIcon.backgroundColor = scheme === 'dark' ? '#22c55e' : '#16a34a';
  closableIcon.borderStyle = 'none';
  closableIcon.borderWidth = 0;
  const closableIconEl = closableIcon.render();
  Object.assign(closableIconEl.style, {
    position: 'relative', width: '28px', height: '28px',
    borderRadius: '6px', flexShrink: '0',
  });
  const closableIconText = document.createElement('div');
  closableIconText.textContent = '✓';
  Object.assign(closableIconText.style, {
    position: 'absolute', inset: '0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '16px', fontWeight: '700', color: '#fff',
  });
  closableIconEl.appendChild(closableIconText);
  closableHeader.appendChild(closableIconEl);

  const closableTitle = document.createElement('div');
  closableTitle.textContent = 'Task Complete';
  Object.assign(closableTitle.style, { fontSize: '13px', fontWeight: '700' });
  closableHeader.appendChild(closableTitle);
  closableContent.appendChild(closableHeader);

  const closableSep = document.createElement('div');
  Object.assign(closableSep.style, {
    height: '1px', marginBottom: '8px',
    backgroundColor: scheme === 'dark' ? '#555' : '#ddd',
  });
  closableContent.appendChild(closableSep);

  for (const line of ['Build passed successfully', 'All 42 tests green']) {
    const lineEl = document.createElement('div');
    lineEl.textContent = line;
    Object.assign(lineEl.style, { fontSize: '12px', marginBottom: '4px' });
    closableContent.appendChild(lineEl);
  }

  const closableHint = new HintView({
    anchor: closableBtn, alignment: 'BottomCenter', theme, scheme,
    content: closableContent,
    trigger: 'click',
    arrow: true,
    borderWidth: 1,
    showDelay: 0, hideDelay: 0,
  });
  allHints.push(closableHint);

  // Close button hides the hint
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closableHint.hideImmediate();
  });

  // Right-edge closable
  const closableSpacer = document.createElement('div');
  closableSpacer.style.flex = '1';
  closableRow.appendChild(closableSpacer);

  const closableBtnR = makeBtn('Click (right edge)', btnBg, btnColor);
  closableRow.appendChild(closableBtnR);

  const closableContent2 = document.createElement('div');
  Object.assign(closableContent2.style, { width: '240px', padding: '10px', position: 'relative' });

  const closeBtn2 = document.createElement('div');
  closeBtn2.textContent = '✕';
  Object.assign(closeBtn2.style, {
    position: 'absolute', top: '10px', right: '10px',
    width: '20px', height: '20px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '12px', fontWeight: '700', color: '#fff',
    backgroundColor: '#dc2626', borderRadius: '4px',
    cursor: 'pointer', userSelect: 'none', lineHeight: '1',
  });
  closableContent2.appendChild(closeBtn2);

  const closableHeader2 = document.createElement('div');
  Object.assign(closableHeader2.style, {
    display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px',
    paddingRight: '24px',
  });
  const cIcon2 = new View();
  cIcon2.backgroundColor = scheme === 'dark' ? '#22c55e' : '#16a34a';
  cIcon2.borderStyle = 'none'; cIcon2.borderWidth = 0;
  const cIconEl2 = cIcon2.render();
  Object.assign(cIconEl2.style, { position: 'relative', width: '28px', height: '28px', borderRadius: '6px', flexShrink: '0' });
  const cIconTxt2 = document.createElement('div');
  cIconTxt2.textContent = '✓';
  Object.assign(cIconTxt2.style, { position: 'absolute', inset: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '700', color: '#fff' });
  cIconEl2.appendChild(cIconTxt2);
  closableHeader2.appendChild(cIconEl2);
  const cTitle2 = document.createElement('div');
  cTitle2.textContent = 'Task Complete';
  Object.assign(cTitle2.style, { fontSize: '13px', fontWeight: '700' });
  closableHeader2.appendChild(cTitle2);
  closableContent2.appendChild(closableHeader2);

  const cSep2 = document.createElement('div');
  Object.assign(cSep2.style, { height: '1px', marginBottom: '8px', backgroundColor: scheme === 'dark' ? '#555' : '#ddd' });
  closableContent2.appendChild(cSep2);
  for (const line of ['Build passed successfully', 'All 42 tests green']) {
    const l = document.createElement('div');
    l.textContent = line;
    Object.assign(l.style, { fontSize: '12px', marginBottom: '4px' });
    closableContent2.appendChild(l);
  }

  const closableHint2 = new HintView({
    anchor: closableBtnR, alignment: 'BottomCenter', theme, scheme,
    content: closableContent2, trigger: 'click', arrow: true,
    borderWidth: 1, showDelay: 0, hideDelay: 0,
  });
  allHints.push(closableHint2);
  closeBtn2.addEventListener('click', (e) => { e.stopPropagation(); closableHint2.hideImmediate(); });

  sec12c.appendChild(closableRow);

  // ===== 12b. Input hint (accept/cancel) =====
  const sec12b = addSection(container, 'Input Hint (type + accept/cancel)', labelColor, bgColor);
  const inputRow = document.createElement('div');
  Object.assign(inputRow.style, { display: 'flex', gap: '16px', padding: '16px' });

  const inputBtn = makeBtn('Click to edit', btnBg, btnColor);
  inputRow.appendChild(inputBtn);

  const inputContent = document.createElement('div');
  Object.assign(inputContent.style, { width: '260px', padding: '10px' });

  // Header: icon + title
  const inpHeader = document.createElement('div');
  Object.assign(inpHeader.style, { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' });
  const inpIcon = new View();
  inpIcon.backgroundColor = scheme === 'dark' ? '#8b5cf6' : '#7c3aed';
  inpIcon.borderStyle = 'none'; inpIcon.borderWidth = 0;
  const inpIconEl = inpIcon.render();
  Object.assign(inpIconEl.style, { position: 'relative', width: '28px', height: '28px', borderRadius: '6px', flexShrink: '0' });
  const inpIconTxt = document.createElement('div');
  inpIconTxt.textContent = '✎';
  Object.assign(inpIconTxt.style, { position: 'absolute', inset: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: '#fff' });
  inpIconEl.appendChild(inpIconTxt);
  inpHeader.appendChild(inpIconEl);
  const inpTitle = document.createElement('div');
  inpTitle.textContent = 'Edit Value';
  Object.assign(inpTitle.style, { fontSize: '13px', fontWeight: '700' });
  inpHeader.appendChild(inpTitle);
  inputContent.appendChild(inpHeader);

  const inpSep = document.createElement('div');
  Object.assign(inpSep.style, { height: '1px', marginBottom: '8px', backgroundColor: scheme === 'dark' ? '#555' : '#ddd' });
  inputContent.appendChild(inpSep);

  const inpExplain = document.createElement('div');
  inpExplain.textContent = 'Enter any value to update the configuration.';
  Object.assign(inpExplain.style, { fontSize: '11px', marginBottom: '8px', color: scheme === 'dark' ? '#aaa' : '#666' });
  inputContent.appendChild(inpExplain);

  const inputField = document.createElement('input');
  inputField.type = 'text';
  inputField.placeholder = 'Type something...';
  Object.assign(inputField.style, {
    width: '100%', boxSizing: 'border-box',
    padding: '6px 8px', fontSize: '12px',
    border: `1px solid ${scheme === 'dark' ? '#555' : '#ccc'}`,
    borderRadius: '4px', marginBottom: '10px',
    backgroundColor: scheme === 'dark' ? '#2a2a2a' : '#fff',
    color: scheme === 'dark' ? '#e0e0e0' : '#1a1a1a',
    outline: 'none',
  });
  inputContent.appendChild(inputField);

  const inputActions = document.createElement('div');
  Object.assign(inputActions.style, { display: 'flex', gap: '8px', justifyContent: 'flex-end' });

  const cancelBtn = document.createElement('div');
  cancelBtn.textContent = 'Cancel';
  Object.assign(cancelBtn.style, {
    padding: '4px 12px', fontSize: '12px', borderRadius: '4px',
    cursor: 'pointer', userSelect: 'none',
    backgroundColor: '#dc2626',
    color: '#fff',
  });
  const acceptBtn = document.createElement('div');
  acceptBtn.textContent = 'Accept';
  Object.assign(acceptBtn.style, {
    padding: '4px 12px', fontSize: '12px', borderRadius: '4px',
    cursor: 'pointer', userSelect: 'none',
    backgroundColor: '#16a34a', color: '#fff',
  });
  inputActions.appendChild(acceptBtn);
  inputActions.appendChild(cancelBtn);

  inputContent.appendChild(inputActions);

  const inputHint = new HintView({
    anchor: inputBtn, alignment: 'BottomLeft', theme, scheme,
    content: inputContent, trigger: 'click', arrow: true,
    borderWidth: 1, showDelay: 0, hideDelay: 0,
  });
  allHints.push(inputHint);

  cancelBtn.addEventListener('click', (e) => { e.stopPropagation(); inputHint.hideImmediate(); });
  acceptBtn.addEventListener('click', (e) => { e.stopPropagation(); inputHint.hideImmediate(); });

  // Right-edge input hint
  const inputSpacer = document.createElement('div');
  inputSpacer.style.flex = '1';
  inputRow.appendChild(inputSpacer);

  const inputBtnR = makeBtn('Click to edit (right edge)', btnBg, btnColor);
  inputRow.appendChild(inputBtnR);

  const inputContent2 = document.createElement('div');
  Object.assign(inputContent2.style, { width: '260px', padding: '10px' });

  // Header: icon + title
  const inpHeader2 = document.createElement('div');
  Object.assign(inpHeader2.style, { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' });
  const inpIcon2 = new View();
  inpIcon2.backgroundColor = scheme === 'dark' ? '#8b5cf6' : '#7c3aed';
  inpIcon2.borderStyle = 'none'; inpIcon2.borderWidth = 0;
  const inpIconEl2 = inpIcon2.render();
  Object.assign(inpIconEl2.style, { position: 'relative', width: '28px', height: '28px', borderRadius: '6px', flexShrink: '0' });
  const inpIconTxt2 = document.createElement('div');
  inpIconTxt2.textContent = '✎';
  Object.assign(inpIconTxt2.style, { position: 'absolute', inset: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: '#fff' });
  inpIconEl2.appendChild(inpIconTxt2);
  inpHeader2.appendChild(inpIconEl2);
  const inpTitle2 = document.createElement('div');
  inpTitle2.textContent = 'Edit Value';
  Object.assign(inpTitle2.style, { fontSize: '13px', fontWeight: '700' });
  inpHeader2.appendChild(inpTitle2);
  inputContent2.appendChild(inpHeader2);

  const inpSep2 = document.createElement('div');
  Object.assign(inpSep2.style, { height: '1px', marginBottom: '8px', backgroundColor: scheme === 'dark' ? '#555' : '#ddd' });
  inputContent2.appendChild(inpSep2);

  const inpExplain2 = document.createElement('div');
  inpExplain2.textContent = 'Enter any value to update the configuration.';
  Object.assign(inpExplain2.style, { fontSize: '11px', marginBottom: '8px', color: scheme === 'dark' ? '#aaa' : '#666' });
  inputContent2.appendChild(inpExplain2);

  const inputField2 = document.createElement('input');
  inputField2.type = 'text';
  inputField2.placeholder = 'Type something...';
  Object.assign(inputField2.style, {
    width: '100%', boxSizing: 'border-box',
    padding: '6px 8px', fontSize: '12px',
    border: `1px solid ${scheme === 'dark' ? '#555' : '#ccc'}`,
    borderRadius: '4px', marginBottom: '10px',
    backgroundColor: scheme === 'dark' ? '#2a2a2a' : '#fff',
    color: scheme === 'dark' ? '#e0e0e0' : '#1a1a1a',
    outline: 'none',
  });
  inputContent2.appendChild(inputField2);

  const inputActions2 = document.createElement('div');
  Object.assign(inputActions2.style, { display: 'flex', gap: '8px', justifyContent: 'flex-end' });

  const acceptBtn2 = document.createElement('div');
  acceptBtn2.textContent = 'Accept';
  Object.assign(acceptBtn2.style, {
    padding: '4px 12px', fontSize: '12px', borderRadius: '4px',
    cursor: 'pointer', userSelect: 'none',
    backgroundColor: '#16a34a', color: '#fff',
  });
  inputActions2.appendChild(acceptBtn2);

  const cancelBtn2 = document.createElement('div');
  cancelBtn2.textContent = 'Cancel';
  Object.assign(cancelBtn2.style, {
    padding: '4px 12px', fontSize: '12px', borderRadius: '4px',
    cursor: 'pointer', userSelect: 'none',
    backgroundColor: '#dc2626', color: '#fff',
  });
  inputActions2.appendChild(cancelBtn2);

  inputContent2.appendChild(inputActions2);

  const inputHint2 = new HintView({
    anchor: inputBtnR, alignment: 'BottomCenter', theme, scheme,
    content: inputContent2, trigger: 'click', arrow: true,
    borderWidth: 1, showDelay: 0, hideDelay: 0,
  });
  allHints.push(inputHint2);

  acceptBtn2.addEventListener('click', (e) => { e.stopPropagation(); inputHint2.hideImmediate(); });
  cancelBtn2.addEventListener('click', (e) => { e.stopPropagation(); inputHint2.hideImmediate(); });

  sec12b.appendChild(inputRow);

  // ===== 13. Disabled =====
  const sec12 = addSection(container, 'Disabled', labelColor, bgColor);
  const disRow = document.createElement('div');
  Object.assign(disRow.style, { display: 'flex', gap: '16px', padding: '16px', alignItems: 'center' });

  const disBtn = makeBtn('Hover (disabled hint)', btnBg, btnColor);
  disRow.appendChild(disBtn);

  const disHint = new HintView({
    anchor: disBtn, alignment: 'BottomCenter', theme, scheme,
    content: hintText('You should not see this'),
    trigger: 'hover',
    disabled: true,
  });
  allHints.push(disHint);

  const disToggle = makeBtn('Toggle disabled', '#ea580c', '#fff');
  disToggle.addEventListener('click', () => {
    disHint.disabled = !disHint.disabled;
    disToggle.textContent = disHint.disabled ? 'Enable' : 'Disable';
  });
  disRow.appendChild(disToggle);
  sec12.appendChild(disRow);

  // ===== 13. Auto-flip demo =====
  const sec13 = addSection(container, 'Auto-flip (push to edge)', labelColor, bgColor);
  const flipRow = document.createElement('div');
  Object.assign(flipRow.style, {
    display: 'flex', justifyContent: 'space-between', padding: '16px',
  });

  // Button at far left
  const flipLeft = makeBtn('LeftCenter', btnBg, btnColor);
  flipRow.appendChild(flipLeft);
  const flipLeftHint = new HintView({
    anchor: flipLeft, alignment: 'LeftCenter', theme, scheme,
    content: hintText('Should auto-flip if no space on left', true),
    trigger: 'hover', arrow: true,
    showDelay: 100, hideDelay: 100,
  });
  allHints.push(flipLeftHint);

  // Button at far right
  const flipRight = makeBtn('RightCenter', btnBg, btnColor);
  flipRow.appendChild(flipRight);
  const flipRightHint = new HintView({
    anchor: flipRight, alignment: 'RightCenter', theme, scheme,
    content: hintText('Should auto-flip if no space on right', true),
    trigger: 'hover', arrow: true,
    showDelay: 100, hideDelay: 100,
  });
  allHints.push(flipRightHint);
  sec13.appendChild(flipRow);

  // ===== 14. MouseCursor =====
  const sec14 = addSection(container, 'MouseCursor Alignment', labelColor, bgColor);
  const cursorRow = document.createElement('div');
  Object.assign(cursorRow.style, { padding: '16px' });

  const cursorArea = document.createElement('div');
  Object.assign(cursorArea.style, {
    width: '100%', height: '80px',
    backgroundColor: scheme === 'dark' ? '#334155' : '#e2e8f0',
    borderRadius: '6px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '13px', color: subLabelColor,
  });
  cursorArea.textContent = 'Hover anywhere in this area';
  cursorRow.appendChild(cursorArea);

  const cursorHint = new HintView({
    anchor: cursorArea, alignment: 'MouseCursor', theme, scheme,
    content: hintText('Following cursor'),
    trigger: 'hover',
    showDelay: 0, hideDelay: 100,
  });
  allHints.push(cursorHint);
  sec14.appendChild(cursorRow);

  // ===== 15. Programmatic trigger (at bottom edge) =====
  const sec15 = addSection(container, 'Programmatic Trigger (2) — at bottom edge', labelColor, bgColor);
  const progRow = document.createElement('div');
  Object.assign(progRow.style, {
    display: 'flex', gap: '12px', padding: '16px', alignItems: 'center',
    justifyContent: 'space-between',
  });

  // Left target
  const progLeftWrap = document.createElement('div');
  Object.assign(progLeftWrap.style, { display: 'flex', gap: '8px', alignItems: 'center' });

  const progTargetLeft = makeBtn('Target Left', btnBg, btnColor);
  progLeftWrap.appendChild(progTargetLeft);

  const progHintLeft = new HintView({
    anchor: progTargetLeft, alignment: 'BottomCenter', theme, scheme,
    content: hintText('Programmatic (left edge)'),
    trigger: 'programmatic',
    arrow: true,
    showDelay: 0, hideDelay: 0,
  });
  allHints.push(progHintLeft);

  const showBtnL = makeBtn('Show', '#16a34a', '#fff');
  showBtnL.addEventListener('click', () => progHintLeft.showImmediate());
  progLeftWrap.appendChild(showBtnL);

  const hideBtnL = makeBtn('Hide', '#dc2626', '#fff');
  hideBtnL.addEventListener('click', () => progHintLeft.hideImmediate());
  progLeftWrap.appendChild(hideBtnL);

  const toggleBtnL = makeBtn('Toggle', '#2563eb', '#fff');
  toggleBtnL.addEventListener('click', () => progHintLeft.toggle());
  progLeftWrap.appendChild(toggleBtnL);

  progRow.appendChild(progLeftWrap);

  // Right target (edge case)
  const progRightWrap = document.createElement('div');
  Object.assign(progRightWrap.style, { display: 'flex', gap: '8px', alignItems: 'center' });

  const showBtnR = makeBtn('Show', '#16a34a', '#fff');
  const hideBtnR = makeBtn('Hide', '#dc2626', '#fff');
  const toggleBtnR = makeBtn('Toggle', '#2563eb', '#fff');
  progRightWrap.appendChild(showBtnR);
  progRightWrap.appendChild(hideBtnR);
  progRightWrap.appendChild(toggleBtnR);

  const progTargetRight = makeBtn('Target Right', btnBg, btnColor);
  progRightWrap.appendChild(progTargetRight);

  const progHintRight = new HintView({
    anchor: progTargetRight, alignment: 'BottomCenter', theme, scheme,
    content: hintText('This hint has longer text to force arrow realignment on the right edge'),
    trigger: 'programmatic',
    arrow: true,
    showDelay: 0, hideDelay: 0,
  });
  allHints.push(progHintRight);

  showBtnR.addEventListener('click', () => progHintRight.showImmediate());
  hideBtnR.addEventListener('click', () => progHintRight.hideImmediate());
  toggleBtnR.addEventListener('click', () => progHintRight.toggle());

  progRow.appendChild(progRightWrap);
  sec15.appendChild(progRow);
}

// =====================
// Helpers
// =====================

/** Create hint content string — colors inherited from hint's theme bg/text */
function hintText(text: string, nowrap?: boolean): string {
  const ws = nowrap ? 'white-space:nowrap;' : '';
  return `<div style="padding:6px 10px;font-size:12px;${ws}">${text}</div>`;
}

function makeBtn(text: string, bg: string, color: string): HTMLDivElement {
  const btn = document.createElement('div');
  btn.textContent = text;
  Object.assign(btn.style, {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    padding: '6px 14px', fontSize: '12px', fontWeight: '500',
    backgroundColor: bg, color,
    borderRadius: '4px', cursor: 'pointer', userSelect: 'none',
    border: '1px solid transparent',
  });
  return btn;
}

function addSection(
  container: HTMLElement,
  title: string,
  labelColor: string,
  bgColor: string,
): HTMLDivElement {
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
