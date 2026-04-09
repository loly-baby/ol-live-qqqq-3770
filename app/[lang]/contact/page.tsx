import type { Metadata } from 'next';
import { ContactSections } from '@/components/sections';
import { isLang, type Lang } from '@/lib/i18n';
import { localizedPageMetadata } from '@/lib/page-metadata';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  if (!isLang(params.lang)) return {};
  return localizedPageMetadata(params.lang as Lang, `/${params.lang}/contact`, 'Contact');
}

export default function ContactPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  return <ContactSections lang={params.lang as Lang} />;
}
