// Build-time entry: renders each page to static HTML so search engines
// (and visitors without JavaScript) get the full content. See scripts/prerender.mjs.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { RouterProvider } from './lib/router';
import type { Route } from './lib/router';

export const render = (route: Route) =>
  renderToString(
    <StrictMode>
      <RouterProvider initial={route}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </RouterProvider>
    </StrictMode>,
  );

export { ROUTES, buildHead, fileFor, sitemapXml, robotsTxt } from './lib/seo';
