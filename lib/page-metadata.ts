import type { Metadata } from 'next';
import type { Lang } from './i18n';
import { getPageMetadata, absoluteUrl } from './site';

export function localizedPageMetadata(lang: Lang, path: string, title?: string, description?: string): Metadata {
  const base = getPageMetadata(lang, title, description);
  return {
    ...base,
    alternates: {
      canonical: absoluteUrl(path),
      languages: {
        'zh-CN': absoluteUrl(path.replace(/^\/en/, '/zh')),
        en: absoluteUrl(path.replace(/^\/zh/, '/en')),
      },
    },
    openGraph: {
      ...base.openGraph,
      url: absoluteUrl(path),
    },
  };
}
