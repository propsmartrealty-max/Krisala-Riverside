import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';
import { initAnalytics } from './utils/analytics';
import { initDynamicFavicon } from './utils/dynamicFavicon';

initAnalytics();
initDynamicFavicon();

const rootEl = document.getElementById('root')!;
const initialSlug =
  typeof window !== 'undefined' ? window.location.pathname.replace(/^\/+|\/+$/g, '') : '';

const app = (
  <StrictMode>
    <App initialSlug={initialSlug} />
  </StrictMode>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
