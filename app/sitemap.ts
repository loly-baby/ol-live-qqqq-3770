import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/zh',
    '/zh/features',
    '/zh/pricing',
    '/zh/faq',
    '/zh/contact',
    '/en',
    '/en/features',
    '/en/pricing',
    '/en/faq',
    '/en/contact',
  ];
  return paths.map((path) => ({ url: absoluteUrl(path), lastModified: new Date() }));
}
