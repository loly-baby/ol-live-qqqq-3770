import type { Metadata } from 'next';
import { HomeSections } from '@/components/sections';
import { getDictionary, isLang, type Lang } from '@/lib/i18n';
import { localizedPageMetadata } from '@/lib/page-metadata';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang as Lang);
  return localizedPageMetadata(params.lang as Lang, `/${params.lang}`, dict.seo.siteName, dict.seo.description);
}

export default function HomePage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  return <HomeSections lang={params.lang as Lang} />;
}
