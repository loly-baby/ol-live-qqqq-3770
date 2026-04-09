import './globals.css';
import type { Metadata } from 'next';
import { organizationSchema, websiteSchema } from '@/lib/site';

export const metadata: Metadata = {
  title: 'ClipOps AI',
  description: 'AI video operations workspace website.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      </body>
    </html>
  );
}
