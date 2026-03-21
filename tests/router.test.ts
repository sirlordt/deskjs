import { describe, it, expect, beforeEach } from 'vitest';
import { Router } from '../src/router';

describe('Router', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>';
    window.location.hash = '';
  });

  it('throws error if container does not exist', () => {
    expect(() => new Router('no-existe')).toThrowError('Container #no-existe not found');
  });

  it('resolves registered route', () => {
    const router = new Router('app');
    router.addRoute('/', () => '<h1>Home</h1>');
    router.start();

    expect(document.getElementById('app')!.innerHTML).toBe('<h1>Home</h1>');
  });

  it('shows 404 for unregistered route', () => {
    window.location.hash = '#/inexistente';
    const router = new Router('app');
    router.addRoute('/', () => '<h1>Home</h1>');
    router.resolve();

    const content = document.getElementById('app')!.innerHTML;
    expect(content).toContain('404');
  });

  it('resolves to / when hash is empty', () => {
    window.location.hash = '';
    const router = new Router('app');
    router.addRoute('/', () => '<h1>Home</h1>');
    router.start();

    expect(document.getElementById('app')!.innerHTML).toBe('<h1>Home</h1>');
  });

  it('navigates programmatically', () => {
    const router = new Router('app');
    router.addRoute('/about', () => '<h1>About</h1>');
    router.navigate('/about');

    expect(window.location.hash).toBe('#/about');
  });
});
