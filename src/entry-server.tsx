import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';

export { PROGRAMMATIC_ROUTES } from './data/programmaticRoutes';
export { SEO_FAQS } from './data/seoEcosystem';

export function render(slug = '') {
  return renderToString(
    <StrictMode>
      <App initialSlug={slug} />
    </StrictMode>
  );
}
