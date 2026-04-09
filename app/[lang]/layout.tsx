import { notFound } from 'next/navigation';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { isLang, type Lang } from '@/lib/i18n';

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang as Lang;
  return (
    <>
      <SiteHeader lang={lang} />
      <main>{children}</main>
      <SiteFooter lang={lang} />
    </>
  );
}
