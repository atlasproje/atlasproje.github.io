import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Language } from '../types/i18n';

export type Page = 'home' | 'services' | 'projects' | 'about' | 'contact';

export const PAGES: Page[] = ['home', 'services', 'projects', 'about', 'contact'];
export const LANGUAGES: Language[] = ['tr', 'en'];

// Turkish lives at the root with Turkish slugs; English lives under /en.
const SLUGS: Record<Language, Record<Page, string>> = {
  tr: { home: '', services: 'hizmetler', projects: 'projeler', about: 'hakkimizda', contact: 'iletisim' },
  en: { home: '', services: 'services', projects: 'projects', about: 'about', contact: 'contact' },
};

export interface Route {
  lang: Language;
  page: Page;
  section?: string;
}

/** Path for a page, e.g. pathFor('services', 'tr') → '/hizmetler', pathFor('home', 'en') → '/en'. */
export const pathFor = (page: Page, lang: Language): string => {
  const slug = SLUGS[lang][page];
  if (lang === 'tr') return `/${slug}`;
  return slug ? `/en/${slug}` : '/en';
};

export const hrefFor = (page: Page, lang: Language, section?: string) =>
  `${pathFor(page, lang)}${section ? `#${section}` : ''}`;

/** Parse a pathname (+ optional hash) into a route. Pure, so it also runs at build time. */
export const parseUrl = (pathname: string, hash = ''): Route => {
  const parts = pathname.replace(/\.html$/, '').split('/').filter(Boolean);
  let lang: Language = 'tr';
  if (parts[0] === 'en') {
    lang = 'en';
    parts.shift();
  }
  const slug = parts[0] ?? '';
  const page = (Object.keys(SLUGS[lang]) as Page[]).find((p) => SLUGS[lang][p] === slug) ?? 'home';
  const section = hash.replace(/^#/, '') || undefined;
  return { lang, page, section };
};

/** Old links looked like /#/services/data-science. Map them onto the new paths. */
const legacyHashRoute = (hash: string): Route | null => {
  if (!hash.startsWith('#/')) return null;
  const [page, section] = hash.slice(2).split('/');
  if (page === '' || (PAGES as string[]).includes(page)) {
    let lang: Language = 'tr';
    try {
      if (localStorage.getItem('lang') === 'en') lang = 'en';
    } catch {
      /* storage blocked */
    }
    return { lang, page: (page || 'home') as Page, section };
  }
  return null;
};

interface RouterContextType {
  route: Route;
  navigate: (to: Route) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

const readLocation = (): Route => parseUrl(window.location.pathname, window.location.hash);

export const RouterProvider = ({ initial, children }: { initial?: Route; children: ReactNode }) => {
  const [route, setRoute] = useState<Route>(() => initial ?? readLocation());

  const navigate = useCallback((to: Route) => {
    const target = hrefFor(to.page, to.lang, to.section);
    if (target !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', target);
    }
    setRoute(to);
  }, []);

  useEffect(() => {
    const legacy = legacyHashRoute(window.location.hash);
    if (legacy) {
      window.history.replaceState(null, '', hrefFor(legacy.page, legacy.lang, legacy.section));
      setRoute(legacy);
    }
    const onPop = () => setRoute(readLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // After a page renders, jump to the top or to the requested section
  useEffect(() => {
    if (route.section) {
      const el = document.getElementById(route.section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route.page, route.section, route.lang]);

  return <RouterContext.Provider value={{ route, navigate }}>{children}</RouterContext.Provider>;
};

export const useRouter = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within a RouterProvider');
  return ctx;
};

export const useRoute = () => useRouter().route;
