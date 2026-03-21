import { describe, it, expect } from 'vitest';
import { aboutPage } from '../../src/pages/about';

describe('aboutPage', () => {
  it('returns HTML with title About', () => {
    const html = aboutPage();
    expect(html).toContain('<h1>About</h1>');
  });

  it('includes link to Home', () => {
    const html = aboutPage();
    expect(html).toContain('href="#/"');
  });

  it('has correct CSS structure', () => {
    const html = aboutPage().trim();
    expect(html).toMatch(/^<section class="page">/);
  });
});
