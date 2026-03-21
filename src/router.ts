export interface Route {
  path: string;
  render: () => string;
}

export class Router {
  private routes: Map<string, Route> = new Map();
  private container: HTMLElement;

  constructor(containerId: string) {
    const el = document.getElementById(containerId);
    if (!el) throw new Error(`Container #${containerId} not found`);
    this.container = el;

    window.addEventListener('hashchange', () => this.resolve());
  }

  addRoute(path: string, render: () => string): this {
    this.routes.set(path, { path, render });
    return this;
  }

  resolve(): void {
    const hash = window.location.hash.slice(1) || '/';
    const route = this.routes.get(hash);

    if (route) {
      this.container.innerHTML = route.render();
    } else {
      this.container.innerHTML = '<h1>404</h1><p>Página no encontrada</p>';
    }
  }

  navigate(path: string): void {
    window.location.hash = path;
  }

  start(): void {
    this.resolve();
  }
}
