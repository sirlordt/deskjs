import { View } from '../components/view';

export function demoPage(): string {
  return `
    <section class="page page-full">
      <h1>View Component Demo</h1>
      <p>Visual demo of the View component.</p>
      <nav>
        <a href="#/">Back to Home</a>
      </nav>
      <div id="demo-container" style="flex:1;min-height:0;"></div>
    </section>
  `;
}

export function initDemo(): void {
  const container = document.getElementById('demo-container');
  if (!container) return;

  // Root view (adapts to container width and height)
  const root = new View();
  root.name = 'root';
  root.width = container.clientWidth;
  root.height = container.clientHeight;
  root.backgroundColor = '#f0f0f0';
  root.borderColor = '#333';

  window.addEventListener('resize', () => {
    root.width = container.clientWidth;
    root.height = container.clientHeight;
    root.update();
  });

  // --- Top bar 1 (align=top, height=50) ---
  const topBar = new View(root);
  topBar.name = 'topBar';
  topBar.height = 50;
  topBar.align = 'top';
  topBar.backgroundColor = '#ef4444';
  topBar.borderColor = '#dc2626';

  // --- Top bar 2 green (align=top, height=35) ---
  const topBar2 = new View(root);
  topBar2.name = 'topBar2';
  topBar2.height = 35;
  topBar2.align = 'top';
  topBar2.backgroundColor = '#22c55e';
  topBar2.borderColor = '#16a34a';

  // --- Bottom bar 1 (align=bottom, height=40) ---
  const bottomBar = new View(root);
  bottomBar.name = 'bottomBar';
  bottomBar.height = 40;
  bottomBar.align = 'bottom';
  bottomBar.backgroundColor = '#f59e0b';
  bottomBar.borderColor = '#d97706';

  // --- Bottom bar 2 green (align=bottom, height=35) ---
  const bottomBar2 = new View(root);
  bottomBar2.name = 'bottomBar2';
  bottomBar2.height = 35;
  bottomBar2.align = 'bottom';
  bottomBar2.backgroundColor = '#22c55e';
  bottomBar2.borderColor = '#16a34a';

  // --- Client area (fills remaining space between top and bottom) ---
  const clientArea = new View(root);
  clientArea.name = 'clientArea';
  clientArea.align = 'client';
  clientArea.backgroundColor = '#e5e7eb';
  clientArea.borderColor = '#999';

  // Left panel 1 (align=left, width=150)
  const left1 = new View(clientArea);
  left1.name = 'left1';
  left1.width = 150;
  left1.align = 'left';
  left1.backgroundColor = '#3b82f6';
  left1.borderColor = '#2563eb';

  // Left panel 2 (align=left, width=100)
  const left2 = new View(clientArea);
  left2.name = 'left2';
  left2.width = 100;
  left2.align = 'left';
  left2.backgroundColor = '#06b6d4';
  left2.borderColor = '#0891b2';

  // Right panel 1 (align=right, width=150)
  const right1 = new View(clientArea);
  right1.name = 'right1';
  right1.width = 150;
  right1.align = 'right';
  right1.backgroundColor = '#8b5cf6';
  right1.borderColor = '#7c3aed';

  // Right panel 2 (align=right, width=100)
  const right2 = new View(clientArea);
  right2.name = 'right2';
  right2.width = 100;
  right2.align = 'right';
  right2.backgroundColor = '#f97316';
  right2.borderColor = '#ea580c';

  // Center (align=client, fills remaining space)
  const center = new View(clientArea);
  center.name = 'center';
  center.align = 'client';
  center.backgroundColor = '#f1f5f9';
  center.borderColor = '#cbd5e1';

  // Anchored to all edges, 10px margin
  const anchored2 = new View(center);
  anchored2.name = 'anchored2';
  anchored2.left = 10;
  anchored2.top = 5;
  anchored2.right = 15;
  anchored2.bottom = 20;
  anchored2.anchors = { toLeft: true, toTop: true, toRight: true, toBottom: true };
  anchored2.backgroundColor = '#fbbf24';
  anchored2.borderColor = '#f59e0b';

  // Anchored box (bottom-right corner, 50px from edges)
  const anchored = new View(center);
  anchored.name = 'anchored';
  anchored.width = 80;
  anchored.height = 80;
  anchored.right = 50;
  anchored.bottom = 50;
  anchored.anchors = { toLeft: false, toTop: false, toRight: true, toBottom: true };
  anchored.backgroundColor = '#22c55e';
  anchored.borderColor = '#16a34a';

  // Anchored to right 50px, top 50px
  const anchoredRight = new View(center);
  anchoredRight.name = 'anchoredRight';
  anchoredRight.width = 80;
  anchoredRight.height = 80;
  anchoredRight.top = 50;
  anchoredRight.right = 50;
  anchoredRight.anchors = { toLeft: false, toTop: true, toRight: true, toBottom: false };
  anchoredRight.backgroundColor = '#22c55e';
  anchoredRight.borderColor = '#16a34a';

  // Anchored to bottom only, 50px from bottom
  const anchoredBottom = new View(center);
  anchoredBottom.name = 'anchoredBottom';
  anchoredBottom.width = 80;
  anchoredBottom.height = 80;
  anchoredBottom.left = 50;
  anchoredBottom.bottom = 50;
  anchoredBottom.anchors = { toLeft: true, toTop: false, toRight: false, toBottom: true };
  anchoredBottom.backgroundColor = '#22c55e';
  anchoredBottom.borderColor = '#16a34a';

  const el = root.render();
  container.appendChild(el);
}
