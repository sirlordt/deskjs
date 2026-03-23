export function homePage(): string {
  return `
    <section class="page">
      <h1>DeskJS</h1>
      <p>SPA vanilla con TypeScript y Vite.</p>
      <nav>
        <a href="#/about">Ir a About</a> |
        <a href="#/demo">View Demo</a> |
        <a href="#/scrollbar">ScrollBar Demo</a> |
        <a href="#/scrollbox">ScrollBox Demo</a> |
        <a href="#/hintview">HintView Demo</a> |
        <a href="#/buttonview">ButtonView Demo</a>
      </nav>
    </section>
  `;
}
