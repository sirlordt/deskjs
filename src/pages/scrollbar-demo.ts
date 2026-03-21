import { ScrollBar } from '../components/scrollbar';
import type { ScrollBarScheme } from '../components/types';

export function scrollbarDemoPage(): string {
  return `
    <section class="page page-full">
      <h1>ScrollBar Demo</h1>
      <nav>
        <a href="#/">Back to Home</a> |
        <a href="#/demo">View Demo</a>
      </nav>
      <div id="scrollbar-demo" style="flex:1;min-height:0;overflow:hidden;"></div>
    </section>
  `;
}

function makeRow(
  container: HTMLElement,
  label: string,
  scheme: ScrollBarScheme,
  bgColor: string,
): void {
  const row = document.createElement('div');
  Object.assign(row.style, {
    display: 'flex', gap: '24px', alignItems: 'center',
    padding: '16px', backgroundColor: bgColor,
    borderBottom: '1px solid #e2e8f0',
  });

  const title = document.createElement('div');
  title.textContent = label;
  Object.assign(title.style, {
    width: '50px', fontWeight: '600', fontSize: '13px', color: '#334155',
    flexShrink: '0',
  });
  row.appendChild(title);

  // Horizontal
  const hSb = new ScrollBar({ kind: 'horizontal', scheme, max: 100, value: 40, showTooltip: true });
  Object.assign(hSb.element.style, { width: '220px' });
  row.appendChild(hSb.element);

  // Vertical
  const vSb = new ScrollBar({ kind: 'vertical', scheme, max: 100, value: 60, showTooltip: true });
  Object.assign(vSb.element.style, { height: '80px' });
  row.appendChild(vSb.element);

  // Horizontal no buttons
  const hNoBtn = new ScrollBar({ kind: 'horizontal', scheme, max: 100, value: 30, showStartZone: false, showEndZone: false });
  Object.assign(hNoBtn.element.style, { width: '160px' });
  row.appendChild(hNoBtn.element);

  // Vertical no buttons
  const vNoBtn = new ScrollBar({ kind: 'vertical', scheme, max: 100, value: 70, showStartZone: false, showEndZone: false });
  Object.assign(vNoBtn.element.style, { height: '80px' });
  row.appendChild(vNoBtn.element);

  // Horizontal with extra buttons
  const hExtra = new ScrollBar({ kind: 'horizontal', scheme, max: 100, value: 50, showTooltip: true });
  Object.assign(hExtra.element.style, { width: '260px' });

  const extraBefore = document.createElement('div');
  extraBefore.textContent = '⊟';
  Object.assign(extraBefore.style, {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: '14px', cursor: 'pointer', fontSize: '9px',
    color: scheme === 'light' ? '#555' : '#ccc',
  });
  hExtra.insertBeforeDecBtn(extraBefore);

  const extraAfter = document.createElement('div');
  extraAfter.textContent = '⊞';
  Object.assign(extraAfter.style, {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: '14px', cursor: 'pointer', fontSize: '9px',
    color: scheme === 'light' ? '#555' : '#ccc',
  });
  hExtra.insertAfterIncBtn(extraAfter);

  row.appendChild(hExtra.element);

  container.appendChild(row);

  requestAnimationFrame(() => {
    hSb.refresh();
    vSb.refresh();
    hNoBtn.refresh();
    vNoBtn.refresh();
    hExtra.refresh();
  });
}

export function initScrollbarDemo(): void {
  const container = document.getElementById('scrollbar-demo');
  if (!container) return;

  Object.assign(container.style, {
    display: 'flex', flexDirection: 'column', backgroundColor: '#fff',
    overflow: 'auto',
  });

  makeRow(container, 'Light', 'light', '#f8fafc');
  makeRow(container, 'Dark', 'dark', '#1e293b');

  // --- Hover mode demo ---
  const hoverSection = document.createElement('div');
  Object.assign(hoverSection.style, {
    padding: '16px', borderBottom: '1px solid #e2e8f0',
  });
  const hoverTitle = document.createElement('div');
  hoverTitle.textContent = 'Hover mode (hover to expand)';
  Object.assign(hoverTitle.style, { fontWeight: '600', fontSize: '13px', color: '#334155', marginBottom: '12px' });
  hoverSection.appendChild(hoverTitle);

  const hoverRow = document.createElement('div');
  Object.assign(hoverRow.style, { display: 'flex', gap: '24px', alignItems: 'center' });

  const hHover = new ScrollBar({ kind: 'horizontal', scheme: 'light', max: 100, value: 40, hover: true });
  Object.assign(hHover.element.style, { width: '220px' });
  hoverRow.appendChild(hHover.element);

  const vHover = new ScrollBar({ kind: 'vertical', scheme: 'light', max: 100, value: 60, hover: true });
  Object.assign(vHover.element.style, { height: '80px' });
  hoverRow.appendChild(vHover.element);

  const hHoverDark = new ScrollBar({ kind: 'horizontal', scheme: 'dark', max: 100, value: 70, hover: true });
  Object.assign(hHoverDark.element.style, { width: '220px' });
  hoverRow.appendChild(hHoverDark.element);

  const vHoverDark = new ScrollBar({ kind: 'vertical', scheme: 'dark', max: 100, value: 30, hover: true });
  Object.assign(vHoverDark.element.style, { height: '80px' });
  hoverRow.appendChild(vHoverDark.element);

  hoverSection.appendChild(hoverRow);
  container.appendChild(hoverSection);

  requestAnimationFrame(() => {
    hHover.refresh(); vHover.refresh();
    hHoverDark.refresh(); vHoverDark.refresh();
  });

  // --- No buttons demo ---
  const noBtnSection = document.createElement('div');
  Object.assign(noBtnSection.style, {
    padding: '16px', borderBottom: '1px solid #e2e8f0',
  });
  const noBtnTitle = document.createElement('div');
  noBtnTitle.textContent = 'No buttons (minimal)';
  Object.assign(noBtnTitle.style, { fontWeight: '600', fontSize: '13px', color: '#334155', marginBottom: '12px' });
  noBtnSection.appendChild(noBtnTitle);

  const noBtnRow = document.createElement('div');
  Object.assign(noBtnRow.style, { display: 'flex', gap: '24px', alignItems: 'center' });

  const hMin = new ScrollBar({ kind: 'horizontal', scheme: 'light', max: 100, value: 50, showStartZone: false, showEndZone: false });
  Object.assign(hMin.element.style, { width: '220px' });
  noBtnRow.appendChild(hMin.element);

  const vMin = new ScrollBar({ kind: 'vertical', scheme: 'light', max: 100, value: 50, showStartZone: false, showEndZone: false });
  Object.assign(vMin.element.style, { height: '80px' });
  noBtnRow.appendChild(vMin.element);

  const hMinDark = new ScrollBar({ kind: 'horizontal', scheme: 'dark', max: 100, value: 50, showStartZone: false, showEndZone: false });
  Object.assign(hMinDark.element.style, { width: '220px' });
  noBtnRow.appendChild(hMinDark.element);

  const vMinDark = new ScrollBar({ kind: 'vertical', scheme: 'dark', max: 100, value: 50, showStartZone: false, showEndZone: false });
  Object.assign(vMinDark.element.style, { height: '80px' });
  noBtnRow.appendChild(vMinDark.element);

  noBtnSection.appendChild(noBtnRow);
  container.appendChild(noBtnSection);

  requestAnimationFrame(() => {
    hMin.refresh(); vMin.refresh();
    hMinDark.refresh(); vMinDark.refresh();
  });

  // --- Extra buttons demo ---
  const extraSection = document.createElement('div');
  Object.assign(extraSection.style, {
    padding: '16px', borderBottom: '1px solid #e2e8f0',
  });
  const extraTitle = document.createElement('div');
  extraTitle.textContent = 'Custom buttons (before/after)';
  Object.assign(extraTitle.style, { fontWeight: '600', fontSize: '13px', color: '#334155', marginBottom: '12px' });
  extraSection.appendChild(extraTitle);

  const extraRow = document.createElement('div');
  Object.assign(extraRow.style, { display: 'flex', gap: '24px', alignItems: 'center' });

  for (const scheme of ['light', 'dark'] as const) {
    const sb = new ScrollBar({ kind: 'horizontal', scheme, max: 100, value: 50, showTooltip: true });
    Object.assign(sb.element.style, { width: '280px' });

    const lineColor = scheme === 'light' ? '#555' : '#ccc';

    // Minus icon: horizontal line 6x2
    const before = document.createElement('div');
    Object.assign(before.style, {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      width: '14px', height: '100%', cursor: 'pointer',
    });
    const minusLine = document.createElement('div');
    Object.assign(minusLine.style, { width: '6px', height: '2px', backgroundColor: lineColor });
    before.appendChild(minusLine);
    before.addEventListener('click', () => sb.decrease(10));
    sb.insertBeforeDecBtn(before);

    // Plus icon: horizontal + vertical lines 6x2 / 2x6
    const after = document.createElement('div');
    Object.assign(after.style, {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      width: '14px', height: '100%', cursor: 'pointer', position: 'relative',
    });
    const plusH = document.createElement('div');
    Object.assign(plusH.style, { width: '6px', height: '2px', backgroundColor: lineColor, position: 'absolute' });
    const plusV = document.createElement('div');
    Object.assign(plusV.style, { width: '2px', height: '6px', backgroundColor: lineColor, position: 'absolute' });
    after.appendChild(plusH);
    after.appendChild(plusV);
    after.addEventListener('click', () => sb.increase(10));
    sb.insertAfterIncBtn(after);

    extraRow.appendChild(sb.element);
    requestAnimationFrame(() => sb.refresh());
  }

  extraSection.appendChild(extraRow);
  container.appendChild(extraSection);

  // --- Different ranges demo ---
  const rangeSection = document.createElement('div');
  Object.assign(rangeSection.style, {
    padding: '16px', borderBottom: '1px solid #e2e8f0',
  });
  const rangeTitle = document.createElement('div');
  rangeTitle.textContent = 'Different ranges (small vs large content)';
  Object.assign(rangeTitle.style, { fontWeight: '600', fontSize: '13px', color: '#334155', marginBottom: '12px' });
  rangeSection.appendChild(rangeTitle);

  const rangeRow = document.createElement('div');
  Object.assign(rangeRow.style, { display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' });

  const ranges = [
    { max: 20, pageStep: 10, label: 'max=20' },
    { max: 100, pageStep: 10, label: 'max=100' },
    { max: 1000, pageStep: 10, label: 'max=1000' },
    { max: 10000, pageStep: 10, label: 'max=10000' },
  ];

  for (const r of ranges) {
    const wrapper = document.createElement('div');
    Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

    const lbl = document.createElement('span');
    lbl.textContent = r.label;
    Object.assign(lbl.style, { fontSize: '11px', color: '#94a3b8' });
    wrapper.appendChild(lbl);

    const sb = new ScrollBar({ kind: 'horizontal', scheme: 'light', max: r.max, value: r.max / 3, pageStep: r.pageStep });
    Object.assign(sb.element.style, { width: '180px' });
    wrapper.appendChild(sb.element);

    rangeRow.appendChild(wrapper);
    requestAnimationFrame(() => sb.refresh());
  }

  rangeSection.appendChild(rangeRow);
  container.appendChild(rangeSection);

  // --- Size demo (all features per size) ---
  const sizeSection = document.createElement('div');
  Object.assign(sizeSection.style, {
    padding: '16px', borderBottom: '1px solid #e2e8f0',
  });
  const sizeTitle = document.createElement('div');
  sizeTitle.textContent = 'All features per size';
  Object.assign(sizeTitle.style, { fontWeight: '600', fontSize: '13px', color: '#334155', marginBottom: '16px' });
  sizeSection.appendChild(sizeTitle);

  const allSbs: ScrollBar[] = [];

  for (const sz of ['small', 'medium', 'large'] as const) {
    const vHeight = sz === 'large' ? '120px' : sz === 'medium' ? '100px' : '80px';
    const hWidth = '200px';

    const sizeGroup = document.createElement('div');
    Object.assign(sizeGroup.style, {
      marginBottom: '20px', paddingBottom: '20px',
      borderBottom: '1px solid #e2e8f0',
    });

    const szLabel = document.createElement('div');
    szLabel.textContent = `Size: ${sz}`;
    Object.assign(szLabel.style, { fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '10px' });
    sizeGroup.appendChild(szLabel);

    // Row 1: Standard (light + dark, H + V)
    const row1Label = document.createElement('div');
    row1Label.textContent = 'Standard';
    Object.assign(row1Label.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px' });
    sizeGroup.appendChild(row1Label);

    const row1 = document.createElement('div');
    Object.assign(row1.style, { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' });

    const r1hL = new ScrollBar({ kind: 'horizontal', scheme: 'light', size: sz, max: 100, value: 40 });
    Object.assign(r1hL.element.style, { width: hWidth });
    row1.appendChild(r1hL.element);

    const r1vL = new ScrollBar({ kind: 'vertical', scheme: 'light', size: sz, max: 100, value: 60 });
    Object.assign(r1vL.element.style, { height: vHeight });
    row1.appendChild(r1vL.element);

    const r1hD = new ScrollBar({ kind: 'horizontal', scheme: 'dark', size: sz, max: 100, value: 70 });
    Object.assign(r1hD.element.style, { width: hWidth });
    row1.appendChild(r1hD.element);

    const r1vD = new ScrollBar({ kind: 'vertical', scheme: 'dark', size: sz, max: 100, value: 30 });
    Object.assign(r1vD.element.style, { height: vHeight });
    row1.appendChild(r1vD.element);

    sizeGroup.appendChild(row1);
    allSbs.push(r1hL, r1vL, r1hD, r1vD);

    // Row 2: No buttons (light + dark, H + V)
    const row2Label = document.createElement('div');
    row2Label.textContent = 'No buttons';
    Object.assign(row2Label.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px' });
    sizeGroup.appendChild(row2Label);

    const row2 = document.createElement('div');
    Object.assign(row2.style, { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' });

    const r2hL = new ScrollBar({ kind: 'horizontal', scheme: 'light', size: sz, max: 100, value: 50, showStartZone: false, showEndZone: false });
    Object.assign(r2hL.element.style, { width: hWidth });
    row2.appendChild(r2hL.element);

    const r2vL = new ScrollBar({ kind: 'vertical', scheme: 'light', size: sz, max: 100, value: 50, showStartZone: false, showEndZone: false });
    Object.assign(r2vL.element.style, { height: vHeight });
    row2.appendChild(r2vL.element);

    const r2hD = new ScrollBar({ kind: 'horizontal', scheme: 'dark', size: sz, max: 100, value: 50, showStartZone: false, showEndZone: false });
    Object.assign(r2hD.element.style, { width: hWidth });
    row2.appendChild(r2hD.element);

    const r2vD = new ScrollBar({ kind: 'vertical', scheme: 'dark', size: sz, max: 100, value: 50, showStartZone: false, showEndZone: false });
    Object.assign(r2vD.element.style, { height: vHeight });
    row2.appendChild(r2vD.element);

    sizeGroup.appendChild(row2);
    allSbs.push(r2hL, r2vL, r2hD, r2vD);

    // Row 3: Hover mode (light + dark, H + V)
    const row3Label = document.createElement('div');
    row3Label.textContent = 'Hover mode';
    Object.assign(row3Label.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px' });
    sizeGroup.appendChild(row3Label);

    const row3 = document.createElement('div');
    Object.assign(row3.style, { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' });

    const r3hL = new ScrollBar({ kind: 'horizontal', scheme: 'light', size: sz, max: 100, value: 40, hover: true });
    Object.assign(r3hL.element.style, { width: hWidth });
    row3.appendChild(r3hL.element);

    const r3vL = new ScrollBar({ kind: 'vertical', scheme: 'light', size: sz, max: 100, value: 60, hover: true });
    Object.assign(r3vL.element.style, { height: vHeight });
    row3.appendChild(r3vL.element);

    const r3hD = new ScrollBar({ kind: 'horizontal', scheme: 'dark', size: sz, max: 100, value: 70, hover: true });
    Object.assign(r3hD.element.style, { width: hWidth });
    row3.appendChild(r3hD.element);

    const r3vD = new ScrollBar({ kind: 'vertical', scheme: 'dark', size: sz, max: 100, value: 30, hover: true });
    Object.assign(r3vD.element.style, { height: vHeight });
    row3.appendChild(r3vD.element);

    sizeGroup.appendChild(row3);
    allSbs.push(r3hL, r3vL, r3hD, r3vD);

    // Row 3b: Hover mode + no buttons (light + dark, H + V)
    const row3bLabel = document.createElement('div');
    row3bLabel.textContent = 'Hover mode + no buttons';
    Object.assign(row3bLabel.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px' });
    sizeGroup.appendChild(row3bLabel);

    const row3b = document.createElement('div');
    Object.assign(row3b.style, { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' });

    const r3bhL = new ScrollBar({ kind: 'horizontal', scheme: 'light', size: sz, max: 100, value: 35, hover: true, showStartZone: false, showEndZone: false });
    Object.assign(r3bhL.element.style, { width: hWidth });
    row3b.appendChild(r3bhL.element);

    const r3bvL = new ScrollBar({ kind: 'vertical', scheme: 'light', size: sz, max: 100, value: 55, hover: true, showStartZone: false, showEndZone: false });
    Object.assign(r3bvL.element.style, { height: vHeight });
    row3b.appendChild(r3bvL.element);

    const r3bhD = new ScrollBar({ kind: 'horizontal', scheme: 'dark', size: sz, max: 100, value: 65, hover: true, showStartZone: false, showEndZone: false });
    Object.assign(r3bhD.element.style, { width: hWidth });
    row3b.appendChild(r3bhD.element);

    const r3bvD = new ScrollBar({ kind: 'vertical', scheme: 'dark', size: sz, max: 100, value: 25, hover: true, showStartZone: false, showEndZone: false });
    Object.assign(r3bvD.element.style, { height: vHeight });
    row3b.appendChild(r3bvD.element);

    sizeGroup.appendChild(row3b);
    allSbs.push(r3bhL, r3bvL, r3bhD, r3bvD);

    // Row 4: Custom buttons (H only, light + dark)
    const row4Label = document.createElement('div');
    row4Label.textContent = 'Custom buttons (before/after)';
    Object.assign(row4Label.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px' });
    sizeGroup.appendChild(row4Label);

    const row4 = document.createElement('div');
    Object.assign(row4.style, { display: 'flex', gap: '12px', alignItems: 'center' });

    for (const sch of ['light', 'dark'] as const) {
      const sb = new ScrollBar({ kind: 'horizontal', scheme: sch, size: sz, max: 100, value: 50, showTooltip: true });
      Object.assign(sb.element.style, { width: '260px' });

      const lineColor = sch === 'light' ? '#555' : '#ccc';
      const btnH = sz === 'large' ? '28px' : sz === 'medium' ? '20px' : '14px';
      const btnW = btnH;
      const lineW = sz === 'large' ? '10px' : sz === 'medium' ? '8px' : '6px';
      const lineH = sz === 'large' ? '3px' : '2px';
      const crossH = sz === 'large' ? '10px' : sz === 'medium' ? '8px' : '6px';
      const crossW = lineH;

      const before = document.createElement('div');
      Object.assign(before.style, {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: btnW, height: '100%', cursor: 'pointer',
      });
      const minusLine = document.createElement('div');
      Object.assign(minusLine.style, { width: lineW, height: lineH, backgroundColor: lineColor });
      before.appendChild(minusLine);
      before.addEventListener('click', () => sb.decrease(10));
      sb.insertBeforeDecBtn(before);

      const after = document.createElement('div');
      Object.assign(after.style, {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: btnW, height: '100%', cursor: 'pointer', position: 'relative',
      });
      const plusH = document.createElement('div');
      Object.assign(plusH.style, { width: lineW, height: lineH, backgroundColor: lineColor, position: 'absolute' });
      const plusV = document.createElement('div');
      Object.assign(plusV.style, { width: crossW, height: crossH, backgroundColor: lineColor, position: 'absolute' });
      after.appendChild(plusH);
      after.appendChild(plusV);
      after.addEventListener('click', () => sb.increase(10));
      sb.insertAfterIncBtn(after);

      row4.appendChild(sb.element);
      allSbs.push(sb);
    }

    sizeGroup.appendChild(row4);

    // Row 5: Different ranges
    const row5Label = document.createElement('div');
    row5Label.textContent = 'Different ranges';
    Object.assign(row5Label.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px', marginTop: '10px' });
    sizeGroup.appendChild(row5Label);

    const row5 = document.createElement('div');
    Object.assign(row5.style, { display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' });

    const ranges = [
      { max: 20, label: 'max=20' },
      { max: 100, label: 'max=100' },
      { max: 1000, label: 'max=1000' },
      { max: 10000, label: 'max=10000' },
    ];

    for (const r of ranges) {
      const wrapper = document.createElement('div');
      Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

      const lbl = document.createElement('span');
      lbl.textContent = r.label;
      Object.assign(lbl.style, { fontSize: '10px', color: '#94a3b8' });
      wrapper.appendChild(lbl);

      const rSb = new ScrollBar({ kind: 'horizontal', scheme: 'light', size: sz, max: r.max, value: r.max / 3, pageStep: 10 });
      Object.assign(rSb.element.style, { width: '160px' });
      wrapper.appendChild(rSb.element);

      row5.appendChild(wrapper);
      allSbs.push(rSb);
    }

    sizeGroup.appendChild(row5);

    // Row 6: Different ranges, no buttons, tooltip
    const row6Label = document.createElement('div');
    row6Label.textContent = 'Different ranges (no buttons, tooltip)';
    Object.assign(row6Label.style, { fontSize: '11px', color: '#94a3b8', marginBottom: '6px', marginTop: '10px' });
    sizeGroup.appendChild(row6Label);

    const row6 = document.createElement('div');
    Object.assign(row6.style, { display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' });

    for (const r of ranges) {
      const wrapper = document.createElement('div');
      Object.assign(wrapper.style, { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' });

      const lbl = document.createElement('span');
      lbl.textContent = r.label;
      Object.assign(lbl.style, { fontSize: '10px', color: '#94a3b8' });
      wrapper.appendChild(lbl);

      const rSb = new ScrollBar({
        kind: 'horizontal', scheme: 'light', size: sz,
        max: r.max, value: r.max / 3, pageStep: 10,
        showStartZone: false, showEndZone: false, showTooltip: true,
      });
      Object.assign(rSb.element.style, { width: '160px' });
      wrapper.appendChild(rSb.element);

      row6.appendChild(wrapper);
      allSbs.push(rSb);
    }

    sizeGroup.appendChild(row6);
    sizeSection.appendChild(sizeGroup);
  }

  const sizeRow = document.createElement('div');
  sizeSection.appendChild(sizeRow);

  requestAnimationFrame(() => allSbs.forEach(sb => sb.refresh()));

  container.appendChild(sizeSection);

  // --- Layout integration ---
  const layoutSection = document.createElement('div');
  Object.assign(layoutSection.style, {
    display: 'flex', flexDirection: 'column',
    borderTop: '2px solid #e2e8f0', height: '300px', flexShrink: '0',
  });

  const layoutTitle = document.createElement('div');
  layoutTitle.textContent = 'Layout integration';
  Object.assign(layoutTitle.style, {
    padding: '8px 16px', fontSize: '13px', fontWeight: '600',
    color: '#334155', backgroundColor: '#f1f5f9',
  });
  layoutSection.appendChild(layoutTitle);

  const layoutBody = document.createElement('div');
  Object.assign(layoutBody.style, {
    flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0',
  });

  const hWrapper = document.createElement('div');
  Object.assign(hWrapper.style, { flex: '1', display: 'flex', minHeight: '0' });

  const content = document.createElement('div');
  Object.assign(content.style, {
    flex: '1', backgroundColor: '#fafafa', overflow: 'hidden',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#94a3b8', fontSize: '14px',
  });
  content.textContent = 'Content area';

  const vScroll = new ScrollBar({ kind: 'vertical', scheme: 'light', max: 200, value: 50, showTooltip: true, hover: true });
  Object.assign(vScroll.element.style, { height: '100%' });

  hWrapper.appendChild(content);
  hWrapper.appendChild(vScroll.element);

  // Bottom row: horizontal scrollbar + corner piece
  const bottomRow = document.createElement('div');
  Object.assign(bottomRow.style, { display: 'flex' });

  const hScroll = new ScrollBar({ kind: 'horizontal', scheme: 'light', max: 300, value: 100, showTooltip: true, hover: true });
  Object.assign(hScroll.element.style, { flex: '1' });

  const corner = document.createElement('div');
  Object.assign(corner.style, {
    width: '14px', height: '14px',
    backgroundColor: 'transparent', flexShrink: '0',
  });

  bottomRow.appendChild(hScroll.element);
  bottomRow.appendChild(corner);

  layoutBody.appendChild(hWrapper);
  layoutBody.appendChild(bottomRow);
  layoutSection.appendChild(layoutBody);
  container.appendChild(layoutSection);

  requestAnimationFrame(() => {
    vScroll.refresh();
    hScroll.refresh();
  });
}
