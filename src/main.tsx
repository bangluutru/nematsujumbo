import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/noto-serif/600.css';
import '@fontsource/noto-serif/700.css';
import '@fontsource/noto-sans-jp/400.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/shippori-mincho/700.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/tokens.css';
import { App } from './App';
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Modern Web Guidance: feature-detect native Popover API and load polyfill ONLY if missing.
if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
  void import('@oddbird/popover-polyfill');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      resetStorageKeys={['jumbo_enishi_2026_vault_v1', 'jumbo_enishi_2026_lang']}
    >
      <App />
    </ErrorBoundary>
  </StrictMode>
);
