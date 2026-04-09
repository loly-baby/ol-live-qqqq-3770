import type { Metadata } from 'next';
import { defaultLang, getDictionary, type Lang } from './i18n';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export function absoluteUrl(path = '/') {
  return new URL(path, siteUrl).toString();
}

export function getPageMetadata(lang: Lang, title?: string, description?: string): Metadata {
  const dict = getDictionary(lang);
  const pageTitle = title ? `${title} | ${dict.seo.siteName}` : dict.seo.siteName;
  const pageDescription = description || dict.seo.description;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: absoluteUrl(`/${lang}`),
      languages: {
        'zh-CN': absoluteUrl('/zh'),
        en: absoluteUrl('/en'),
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: absoluteUrl(`/${lang}`),
      siteName: dict.seo.siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
    },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ClipOps AI',
    url: siteUrl,
    email: 'hello@clipops.ai',
    description: 'AI video operations workspace for ingest, clip generation, packaging, asset archiving, and publishing prep.',
  };
}

export function websiteSchema(lang: Lang = defaultLang) {
  const dict = getDictionary(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: dict.seo.siteName,
    url: absoluteUrl(`/${lang}`),
    inLanguage: lang === 'zh' ? 'zh-CN' : 'en',
    description: dict.seo.description,
  };
}
