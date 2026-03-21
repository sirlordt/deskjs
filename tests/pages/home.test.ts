import { describe, it, expect } from 'vitest';
import { homePage } from '../../src/pages/home';

describe('homePage', () => {
  it('returns HTML with title DeskJS', () => {
    const html = homePage();
    expect(html).toContain('<h1>DeskJS</h1>');
  });

  it('includes link to About', () => {
    const html = homePage();
    expect(html).toContain('href="#/about"');
  });

  it('has correct CSS structure', () => {
    const html = homePage().trim();
    expect(html).toMatch(/^<section class="page">/);
  });
});
