import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { ErrorBoundary } from '../src/components/common/ErrorBoundary';

describe('Render smoke tests', () => {
  it('renders the whole App on the server without throwing and includes core sections & mobile nav', () => {
    const html = renderToString(<App />);
    for (const id of ['numerology', 'history', 'lab', 'culture']) {
      expect(html).toContain(`id="${id}"`);
    }
    // The map is lazy: only its placeholder is present before the section scrolls into view.
    expect(html).toContain('id="map"');
    expect(html).not.toContain('maplibregl');
    // Desktop inline nav, mobile/tablet bottom nav, compact site header, and skip link are present
    expect(html).toContain('mobile-bottom-nav');
    expect(html).toContain('site-header');
    expect(html).toContain('site-nav');
    expect(html).toContain('skip-link');
    // Desktop header displays menu items inline directly without a collapsible "Mục lục" toggle button
    expect(html).not.toContain('menu-button');
  });

  it('ErrorBoundary renders healthy children untouched', () => {
    const html = renderToString(
      <ErrorBoundary>
        <p>ok</p>
      </ErrorBoundary>
    );
    expect(html).toContain('ok');
    expect(html).not.toContain('role="alert"');
  });
});
