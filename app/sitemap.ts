import type { MetadataRoute } from 'next';
import { BERU_DOC_LINKS } from '@/lib/beru-docs-index';

const BASE_URL = 'https://knightshadows.github.io';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/about',
    '/products/beru',
    '/products/tuipdf',
    '/products/beru-index',
  ];

  const docRoutes = BERU_DOC_LINKS.map((doc) => doc.href);

  return [...staticRoutes, ...docRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date('2026-12-15'),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route.startsWith('/products/') ? 0.9 : 0.7,
  }));
}
