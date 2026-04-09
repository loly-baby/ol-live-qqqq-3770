'use client';

import { useState, type FormEvent } from 'react';
import type { Lang } from '@/lib/i18n';
import { getDictionary } from '@/lib/i18n';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Textarea } from '@/components/ui';
import { Send } from 'lucide-react';

export function ContactForm({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).contact;
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setSuccess(true);
      event.currentTarget.reset();
    } else {
      const json = await response.json().catch(() => ({}));
      setError(json.error || 'Failed to submit');
    }

    setLoading(false);
  }

  return (
    <Card className="rounded-[30px] border-white/10 bg-white text-slate-900 shadow-2xl shadow-slate-950/20">
      <CardHeader className="pb-2">
        <CardTitle>{lang === 'zh' ? '预约演示 / 咨询合作' : 'Book a demo / Contact sales'}</CardTitle>
        <CardDescription>{lang === 'zh' ? '留下你的团队信息与需求，我们会尽快与你联系。' : 'Tell us about your team and workflow. We will get back to you soon.'}</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Input name="name" placeholder={t.fields.name} required />
            <Input name="company" placeholder={t.fields.company} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input name="email" type="email" placeholder={t.fields.email} required />
            <Input name="phone" placeholder={t.fields.phone} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input name="teamSize" placeholder={t.fields.teamSize} />
            <Input name="contentType" placeholder={t.fields.contentType} />
          </div>
          <Textarea name="message" placeholder={t.fields.message} required />
          <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button type="submit" className="rounded-2xl" disabled={loading}>
              {loading ? (lang === 'zh' ? '提交中...' : 'Sending...') : t.submit}
              <Send className="ml-2 h-4 w-4" />
            </Button>
            <Button type="button" variant="outline" className="rounded-2xl">{lang === 'zh' ? '下载产品资料' : 'Download deck'}</Button>
          </div>
          {success ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{t.success}</div> : null}
          {error ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
        </form>
      </CardContent>
    </Card>
  );
}
