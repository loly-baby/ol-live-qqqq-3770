'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, HelpCircle, Layers3, Mail, Play, Gauge } from 'lucide-react';
import type { Lang } from '@/lib/i18n';
import { getDictionary } from '@/lib/i18n';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

const navIcons = {
  home: Play,
  features: Layers3,
  pricing: Gauge,
  faq: HelpCircle,
  contact: Mail,
};

export function SiteHeader({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const dict = getDictionary(lang);
  const otherLang: Lang = lang === 'zh' ? 'en' : 'zh';

  const nav = [
    { key: 'home', href: `/${lang}`, label: dict.nav.home },
    { key: 'features', href: `/${lang}/features`, label: dict.nav.features },
    { key: 'pricing', href: `/${lang}/pricing`, label: dict.nav.pricing },
    { key: 'faq', href: `/${lang}/faq`, label: dict.nav.faq },
    { key: 'contact', href: `/${lang}/contact`, label: dict.nav.contact },
  ] as const;

  const otherPath = pathname?.replace(`/${lang}`, `/${otherLang}`) || `/${otherLang}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href={`/${lang}`} className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white shadow-glow">
            <Play className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold tracking-tight text-white">ClipOps AI</div>
            <div className="text-xs text-white/45">{dict.brand}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-2xl bg-white/5 p-1 ring-1 ring-white/10 lg:flex">
          {nav.map((item) => {
            const Icon = navIcons[item.key];
            const active = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition',
                  active ? 'bg-white text-slate-950 shadow-sm' : 'text-white/70 hover:bg-white/5 hover:text-white',
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={otherPath} className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/75 sm:flex">
            <Globe className="h-4 w-4" />
            {otherLang === 'zh' ? '中文' : 'EN'}
          </Link>
          <Button variant="ghost" className="rounded-xl text-white hover:bg-white/10 hover:text-white">{dict.nav.login}</Button>
          <Button className="rounded-xl bg-white text-slate-950 hover:bg-slate-100">{dict.nav.start}</Button>
        </div>
      </div>

      <div className="overflow-x-auto px-6 pb-3 lg:hidden">
        <div className="flex min-w-max gap-2">
          {nav.map((item) => {
            const Icon = navIcons[item.key];
            const active = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 rounded-xl px-4 py-2 text-sm',
                  active ? 'bg-white text-slate-950' : 'bg-white/5 text-white/70 ring-1 ring-white/10',
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          <Link href={otherPath} className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2 text-sm text-white/70 ring-1 ring-white/10">
            <Globe className="h-4 w-4" />
            {otherLang === 'zh' ? '中文' : 'EN'}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const nav = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/features`, label: dict.nav.features },
    { href: `/${lang}/pricing`, label: dict.nav.pricing },
    { href: `/${lang}/faq`, label: dict.nav.faq },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div>
          <div className="font-semibold tracking-tight">ClipOps AI｜{dict.brand}</div>
          <div className="mt-1 text-sm text-slate-500">{dict.seo.description}</div>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-slate-500">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
