import type { Language } from '../types/i18n';
import { LANGUAGES, PAGES, pathFor } from './router';
import type { Page, Route } from './router';
import { MAPS_URL } from './constants';

export const SITE_URL = 'https://atlas-proje.com';

interface PageMeta {
  title: string;
  description: string;
}

// Titles and descriptions are what Google shows in search results.
// Keep titles under ~60 characters and descriptions under ~155.
export const META: Record<Language, Record<Page, PageMeta>> = {
  tr: {
    home: {
      title: 'Atlas Proje | Adana Mühendislik, Yazılım ve Yapay Zeka',
      description:
        "2006'dan beri Adana'da mühendislik projeleri. Bugün işletmelere yapay zeka, veri bilimi ve özel yazılım çözümleri geliştiriyoruz.",
    },
    services: {
      title: 'Hizmetler: Yapay Zeka, Yazılım, Mekanik Tesisat | Atlas Proje',
      description:
        'Yapay zeka ile iş akışı otomasyonu, veri bilimi ve tahminleme, şirket içi yazılım eğitimi, mekanik tesisat (HVAC, yangın, sıhhi tesisat) projeleri. Adana.',
    },
    projects: {
      title: 'Projeler ve Vaka Çalışmaları | Atlas Proje',
      description:
        'Talep tahmini, kalite asistanı, fatura onay otomasyonu, deney tasarımı ve belge okuma (OCR): üretimde çalışan yapay zeka projelerimiz.',
    },
    about: {
      title: "Hakkımızda | 2006'dan Beri Adana'da Mühendislik | Atlas Proje",
      description:
        "Atlas Proje, 2006'da Adana'da kurulan bir mühendislik ve teknoloji firmasıdır. Mekanik tesisat deneyimini yazılım ve yapay zeka ile birleştiriyoruz.",
    },
    contact: {
      title: 'İletişim | Atlas Proje, Seyhan / Adana',
      description:
        'Projeniz için bizimle iletişime geçin. Reşatbey Mah., Seyhan / Adana. Pazartesi–Cuma 09:00–18:00.',
    },
  },
  en: {
    home: {
      title: 'Atlas Proje | Engineering, Software & AI in Adana, Türkiye',
      description:
        'Engineering consultancy in Adana since 2006. Today we build AI, data science and custom software solutions for businesses.',
    },
    services: {
      title: 'Services: AI, Data Science, Software & MEP | Atlas Proje',
      description:
        'AI workflow automation, data science and forecasting, in-house software training, and mechanical & MEP design (HVAC, fire protection, plumbing).',
    },
    projects: {
      title: 'Projects & Case Studies | Atlas Proje',
      description:
        'Demand planning, quality assistant, invoice approval automation, experiment design and document extraction: AI systems running in production.',
    },
    about: {
      title: 'About | Engineering in Adana since 2006 | Atlas Proje',
      description:
        'Atlas Proje is an engineering and technology firm founded in Adana in 2006, combining MEP engineering experience with software and AI.',
    },
    contact: {
      title: 'Contact | Atlas Proje, Seyhan / Adana, Türkiye',
      description:
        'Get in touch about your project. Reşatbey Mah., Seyhan / Adana, Türkiye. Monday–Friday, 09:00–18:00.',
    },
  },
};

export const ROUTES: Route[] = LANGUAGES.flatMap((lang) => PAGES.map((page) => ({ lang, page })));

export const absoluteUrl = (page: Page, lang: Language) => {
  const path = pathFor(page, lang);
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
};

/** Output file for a route: '/' → index.html, '/hizmetler' → hizmetler.html, '/en' → en.html */
export const fileFor = (route: Route) => {
  const path = pathFor(route.page, route.lang);
  return path === '/' ? 'index.html' : `${path.slice(1)}.html`;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Atlas Proje',
  legalName: 'Atlas Proje Müşavirlik Mühendislik İnşaat Taahhüt Ticaret Ltd. Şti.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/logo/logo_atlas.svg`,
  image: `${SITE_URL}/assets/logo/logo_atlas.svg`,
  foundingDate: '2006-04-18',
  description: META.tr.home.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Reşatbey Mah. 62010 Sokak No:32 Erçin Apt. Kat:2 D:6',
    addressLocality: 'Seyhan',
    addressRegion: 'Adana',
    addressCountry: 'TR',
  },
  hasMap: MAPS_URL,
  areaServed: [
    { '@type': 'City', name: 'Adana' },
    { '@type': 'Country', name: 'Türkiye' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  knowsAbout: [
    'Yapay zeka',
    'Artificial intelligence',
    'Veri bilimi',
    'Data science',
    'Yazılım geliştirme',
    'Software development',
    'Mekanik tesisat projesi',
    'MEP engineering',
    'HVAC',
  ],
});

/** Everything that goes in <head> for one route. */
export const buildHead = (route: Route, { noindex = false } = {}) => {
  const meta = META[route.lang][route.page];
  const canonical = absoluteUrl(route.page, route.lang);
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`,
    ...LANGUAGES.map(
      (l) => `<link rel="alternate" hreflang="${l}" href="${absoluteUrl(route.page, l)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${absoluteUrl(route.page, 'tr')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Atlas Proje" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:locale" content="${route.lang === 'tr' ? 'tr_TR' : 'en_US'}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ];
  if (route.page === 'home' || route.page === 'contact') {
    const json = JSON.stringify(organizationJsonLd()).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
};

export const sitemapXml = (lastmod: string) => {
  const urls = ROUTES.map((route) => {
    const alternates = LANGUAGES.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absoluteUrl(route.page, l)}" />`,
    ).join('\n');
    return `  <url>\n    <loc>${absoluteUrl(route.page, route.lang)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
};

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
