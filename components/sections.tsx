import Link from 'next/link';
import { Activity, ArrowRight, Brain, Building2, Captions, CheckCircle2, ChevronRight, Clock3, Database, FileStack, FolderKanban, Globe, Layers3, LayoutTemplate, Library, Mail, MessageSquare, PanelsTopLeft, Phone, Play, Radar, Scissors, ShieldCheck, Sparkles, Users, Wand2, Workflow, Bot, Zap } from 'lucide-react';
import type { Lang } from '@/lib/i18n';
import { getDictionary } from '@/lib/i18n';
import { Badge, Button, Card, CardContent } from '@/components/ui';
import { ContactForm } from '@/components/contact-form';

const featureIcons = [FolderKanban, Brain, Scissors, Wand2, Database, Workflow];
const aiIcons = [Brain, Radar, Sparkles, Database];
const whyIcons = [Library, Captions, ShieldCheck];
const deepFeatureIcons = [FileStack, Bot, LayoutTemplate, Library, PanelsTopLeft, Clock3];
const contactIcons = [Mail, Phone, Globe, Building2];

function SectionTitle({ eyebrow, title, desc, light = false }: { eyebrow: string; title: string; desc?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <Badge className={light ? 'border-white/20 bg-white/5 text-white' : ''}>{eyebrow}</Badge>
      <h2 className={`mt-4 text-3xl font-semibold tracking-tight md:text-5xl ${light ? 'text-white' : 'text-slate-950'}`}>{title}</h2>
      {desc ? <p className={`mt-4 text-base leading-8 md:text-lg ${light ? 'text-white/65' : 'text-slate-600'}`}>{desc}</p> : null}
    </div>
  );
}

export function HomeSections({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.16),transparent_18%),radial-gradient(circle_at_80%_15%,rgba(168,85,247,0.22),transparent_18%),radial-gradient(circle_at_50%_55%,rgba(34,211,238,0.12),transparent_22%)]" />
        <div className="absolute inset-0 bg-hero-grid bg-[size:48px_48px] opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-20 md:pb-24 md:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="border-white/10 bg-white/8 text-white">{dict.hero.badge}</Badge>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white md:text-7xl leading-[1.03]">{dict.hero.title}</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70 md:text-xl">{dict.hero.subtitle}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-100">
                {dict.hero.primary}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Link href={`/${lang}/contact`}>
                <Button size="lg" variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                  {dict.hero.secondary}
                </Button>
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/45">{dict.hero.helper}</p>
          </div>

          <div className="mx-auto mt-16 max-w-6xl">
            <Card className="overflow-hidden border-white/10 bg-white/5 text-white shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="border-b border-white/10 p-8 lg:border-b-0 lg:border-r md:p-10">
                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                      <div>
                        <div className="text-sm text-white/50">Workspace</div>
                        <div className="mt-1 text-xl font-medium">{lang === 'zh' ? '直播拆条项目 / 第 12 期访谈' : 'Live repurposing / Episode 12 interview'}</div>
                      </div>
                      <Badge className="border-emerald-400/20 bg-emerald-400/15 text-emerald-300">AI Running</Badge>
                    </div>
                    <div className="mt-6 grid gap-4 md:grid-cols-3">
                      {[
                        [Activity, lang === 'zh' ? '转写完成' : 'Transcript done', '96%'],
                        [Radar, lang === 'zh' ? '推荐切片' : 'Suggested clips', '18'],
                        [Layers3, lang === 'zh' ? '已生成版本' : 'Versions generated', '9'],
                      ].map(([Icon, label, value]) => {
                        const Cmp = Icon as typeof Activity;
                        return (
                          <div key={label as string} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <div className="flex items-center gap-2 text-xs text-white/50"><Cmp className="h-4 w-4" /> {label}</div>
                            <div className="mt-2 text-3xl font-semibold">{value as string}</div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-6 grid gap-4 md:grid-cols-[0.72fr_0.28fr]">
                      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                        <div className="flex items-center gap-2 text-sm text-white/65"><Sparkles className="h-4 w-4" /> {lang === 'zh' ? 'AI 洞察摘要' : 'AI insight summary'}</div>
                        <p className="mt-3 text-base leading-7 text-white/90">
                          {lang === 'zh'
                            ? '系统识别出“定价策略”和“用户增长误区”是观点密度最高的两段；“如何判断内容是否值得反复投放”拥有最强情绪起伏，适合优先制作竖版短视频。'
                            : 'The system identified “pricing strategy” and “growth misconceptions” as the densest opinion segments. “How to judge whether content is worth reusing” has the strongest emotional swing and is recommended for vertical short-form first.'}
                        </p>
                      </div>
                      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-indigo-400/10 to-fuchsia-400/10 p-5">
                        <div className="text-sm text-white/65">AI Stack</div>
                        <div className="mt-4 space-y-2 text-sm text-white/85">
                          <div className="flex items-center gap-2"><Brain className="h-4 w-4 text-cyan-300" /> Semantic understanding</div>
                          <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-fuchsia-300" /> Clip scoring</div>
                          <div className="flex items-center gap-2"><Captions className="h-4 w-4 text-amber-300" /> Auto packaging</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/[0.03] p-8 md:p-10">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-white/55">{lang === 'zh' ? 'AI 输出结果' : 'AI outputs'}</div>
                      <div className="text-xs text-cyan-300">Live preview</div>
                    </div>
                    <div className="mt-4 space-y-4">
                      {[
                        ['Clip #03', lang === 'zh' ? '情绪高点 · 00:12:04 - 00:12:46' : 'Emotion peak · 00:12:04 - 00:12:46'],
                        ['Clip #07', lang === 'zh' ? '定价观点 · 00:24:18 - 00:25:05' : 'Pricing insight · 00:24:18 - 00:25:05'],
                        ['Clip #11', lang === 'zh' ? '反转片段 · 00:37:20 - 00:38:02' : 'Twist segment · 00:37:20 - 00:38:02'],
                      ].map((item, i) => (
                        <div key={item[0]} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="font-medium text-white">{item[0]}</div>
                            <Badge className="border-white/10 bg-white/5 text-white/80">{i === 0 ? 'Top' : 'Ready'}</Badge>
                          </div>
                          <div className="mt-2 text-sm text-white/55">{item[1]}</div>
                          <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/80">
                            {(lang === 'zh' ? ['9:16', '字幕版', '标题建议'] : ['9:16', 'Captioned', 'Hook copy']).map((tag) => (
                              <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/10">{tag}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-10 text-white/70 md:py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 text-center text-sm uppercase tracking-[0.22em] text-white/35">{dict.sections.logosTitle}</div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {['AI Transcript', 'Clip Scoring', 'Content Ops', 'Asset Search'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center text-white/70 ring-1 ring-white/5">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.sections.painsEyebrow} title={dict.sections.painsTitle} desc={dict.sections.painsDesc} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dict.painPoints.map((pain) => (
              <Card key={pain} className="h-full shadow-sm hover:shadow-lg transition-shadow">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="mt-0.5 rounded-xl bg-red-50 p-2 text-red-600"><CheckCircle2 className="h-5 w-5" /></div>
                  <p className="leading-7 text-slate-700">{pain}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.sections.aiEyebrow} title={dict.sections.aiTitle} desc={dict.sections.aiDesc} />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {dict.aiCards.map((card, idx) => {
              const Icon = aiIcons[idx];
              return (
                <Card key={card.title} className="h-full overflow-hidden shadow-sm">
                  <CardContent className="p-0">
                    <div className="h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500" />
                    <div className="p-7">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-glow"><Icon className="h-5 w-5" /></div>
                      <h3 className="mt-5 text-xl font-semibold tracking-tight">{card.title}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{card.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.sections.featureEyebrow} title={dict.sections.featureTitle} desc={dict.sections.featureDesc} />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {dict.features.map((feature, idx) => {
              const Icon = featureIcons[idx];
              return (
                <Card key={feature.title} className="h-full overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
                  <CardContent className="p-0">
                    <div className="p-7">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white"><Icon className="h-5 w-5" /></div>
                        <Badge>AI + Ops</Badge>
                      </div>
                      <h3 className="mt-5 text-xl font-semibold tracking-tight">{feature.title}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{feature.desc}</p>
                    </div>
                    <div className="px-7 pb-7">
                      <div className="flex h-24 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-sm text-white/80 ring-1 ring-white/5">
                        {lang === 'zh' ? 'AI 正在生成工作流结果' : 'AI generating workflow outputs'}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href={`/${lang}/features`}>
              <Button variant="outline">{lang === 'zh' ? '查看完整功能页' : 'View full features'} <ChevronRight className="ml-1 h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle light eyebrow={dict.sections.workflowEyebrow} title={dict.sections.workflowTitle} desc={dict.sections.workflowDesc} />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {dict.workflow.map(([no, title, desc]) => (
              <Card key={no} className="h-full border-white/10 bg-white/[0.04] text-white shadow-none backdrop-blur">
                <CardContent className="p-7">
                  <div className="text-sm text-cyan-300">{no}</div>
                  <h3 className="mt-3 text-2xl font-medium">{title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.sections.audienceEyebrow} title={dict.sections.audienceTitle} desc={dict.sections.audienceDesc} />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {dict.audiences.map((audience) => (
              <Card key={audience[0]} className="h-full shadow-sm">
                <CardContent className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"><Users className="h-5 w-5" /></div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{audience[0]}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{audience[1]}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.sections.whyEyebrow} title={dict.sections.whyTitle} desc={dict.sections.whyDesc} />
          <div className="grid gap-6 lg:grid-cols-3">
            {dict.whyCards.map((item, idx) => {
              const Icon = whyIcons[idx];
              return (
                <Card key={item[0]} className="h-full bg-white shadow-sm">
                  <CardContent className="p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white"><Icon className="h-5 w-5" /></div>
                    <h3 className="mt-5 text-xl font-semibold">{item[0]}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{item[1]}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.sections.pricingEyebrow} title={dict.sections.pricingTitle} desc={dict.sections.pricingDesc} />
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            {dict.pricing.map((plan) => (
              <Card key={plan.name} className={plan.featured ? 'h-full border-slate-950 bg-slate-950 text-white shadow-2xl shadow-slate-300/50' : 'h-full bg-white shadow-sm'}>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold tracking-tight">{plan.name}</h3>
                    {plan.featured ? <Badge className="bg-white text-slate-950">{lang === 'zh' ? '推荐' : 'Popular'}</Badge> : null}
                  </div>
                  <div className="mt-5 text-4xl font-semibold tracking-tight">{plan.price}</div>
                  <p className={`mt-3 leading-7 ${plan.featured ? 'text-white/70' : 'text-slate-600'}`}>{plan.desc}</p>
                  <div className="mt-6 space-y-3">
                    {plan.points.map((point) => (
                      <div key={point} className="flex items-start gap-3"><CheckCircle2 className={`mt-0.5 h-5 w-5 ${plan.featured ? 'text-white' : 'text-slate-900'}`} /><span className={plan.featured ? 'text-white/90' : 'text-slate-700'}>{point}</span></div>
                    ))}
                  </div>
                  <Link href={`/${lang}/contact`}>
                    <Button className={`mt-8 w-full ${plan.featured ? 'bg-white text-slate-950 hover:bg-slate-100' : ''}`}>{plan.cta}</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-white md:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-14">
            <Badge className="border-white/10 bg-white/10 text-white">ClipOps AI｜{dict.brand}</Badge>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight leading-[1.08] text-white md:text-6xl">{dict.sections.ctaTitle}</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">{dict.sections.ctaDesc}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-100">{dict.sections.ctaPrimary}</Button>
              <Link href={`/${lang}/contact`}>
                <Button size="lg" variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">{dict.sections.ctaSecondary}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FeatureSections({ lang }: { lang: Lang }) {
  const title = lang === 'zh' ? '不是功能堆砌，而是一整条内容工作流。' : 'Not feature stacking — a full content operations flow.';
  const desc = lang === 'zh' ? 'ClipOps AI 把导入、理解、切片、包装、归档、协作和发布准备串成一个统一系统，让视频素材从文件变成内容资产。' : 'ClipOps AI connects ingest, understanding, clipping, packaging, archiving, collaboration, and publishing prep into one product.';
  const sections = lang === 'zh'
    ? [
        ['素材接入层', ['本地上传与批量导入', '按项目管理原始素材', '支持长期沉淀与统一归档']],
        ['AI 理解层', ['自动转写与分段', '摘要与重点提炼', '识别高能片段与观点密度']],
        ['内容包装层', ['竖版 / 横版 / 方版输出', '标题与封面文案建议', '字幕与标签辅助生成']],
        ['资产沉淀层', ['素材、片段、字幕、版本统一入库', '自然语言搜索与筛选', '可复用、可再创作']],
        ['协作与审批层', ['评论、批注、审批流', '角色与权限控制', '交付过程更清晰']],
        ['运营准备层', ['导出不同平台规格', '快速交接运营素材', '减少发前返工与重复整理']],
      ]
    : [
        ['Ingest layer', ['Local uploads and batch ingest', 'Project-based raw footage management', 'Built for long-term archive and reuse']],
        ['AI understanding layer', ['Transcription and segmentation', 'Summaries and key-point extraction', 'Highlight detection and viewpoint density']],
        ['Packaging layer', ['Vertical / horizontal / square outputs', 'Title and cover-hook suggestions', 'Subtitle and tag assistance']],
        ['Asset layer', ['Footage, clips, subtitles, and versions in one library', 'Natural-language search and filtering', 'Reusable and re-editable content system']],
        ['Collaboration layer', ['Comments, notes, and approvals', 'Roles and permissions', 'Cleaner delivery flow']],
        ['Publishing prep layer', ['Export formats for different platforms', 'Faster handoff to operators', 'Less repetitive work before launch']],
      ];
  const lower = lang === 'zh'
    ? ['为什么这些功能会一起出现？', '因为团队真正消耗时间的，不是单个功能，而是多个动作之间的来回切换。', [
        ['减少重复劳动', '少做重复转写、找片段、改尺寸、写文案这类低效工作。'],
        ['提高切片产能', '同一条长视频可以更快产出多个版本，适配多个平台。'],
        ['沉淀长期资产', '把素材和成片系统化归档，后续复用变得轻松。'],
      ]]
    : ['Why do these features belong together?', 'Because the real time sink is not one tool — it is switching between disconnected tasks all day.', [
        ['Less repetitive work', 'Stop re-transcribing, re-cutting, resizing, and rewriting by hand.'],
        ['Higher output volume', 'One long-form asset can produce many more publishable outputs.'],
        ['Long-term asset value', 'Build a structured archive that gets easier to reuse over time.'],
      ]];

  return (
    <>
      <section className="bg-slate-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Badge className="border-white/10 bg-white/10 text-white">{lang === 'zh' ? '功能页' : 'Features'}</Badge>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight leading-[1.05] md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">{desc}</p>
        </div>
      </section>
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 xl:grid-cols-2">
            {sections.map((feature, idx) => {
              const Icon = deepFeatureIcons[idx];
              return (
                <Card key={feature[0]} className="h-full overflow-hidden shadow-sm">
                  <CardContent className="p-0">
                    <div className="h-1.5 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500" />
                    <div className="p-8">
                      <div className="flex items-start gap-5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white"><Icon className="h-6 w-6" /></div>
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight">{feature[0]}</h3>
                          <div className="mt-5 space-y-3">
                            {feature[1].map((bullet) => (
                              <div key={bullet} className="flex items-start gap-3 text-slate-700">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
                                <span className="leading-7">{bullet}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={lang === 'zh' ? '典型收益' : 'Why it matters'} title={lower[0] as string} desc={lower[1] as string} />
          <div className="grid gap-6 md:grid-cols-3">
            {(lower[2] as string[][]).map((item) => (
              <Card key={item[0]} className="h-full bg-white shadow-sm">
                <CardContent className="p-7">
                  <h3 className="text-xl font-semibold">{item[0]}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item[1]}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PricingSections({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const table = lang === 'zh'
    ? [
        ['能力', 'Free', 'Pro', 'Team'],
        ['转写与切片', '基础额度', '高额度', '团队共享额度'],
        ['项目数量', '有限', '无限', '无限'],
        ['资产搜索', '基础', '完整', '完整'],
        ['多版本包装', '基础', '支持', '支持'],
        ['团队成员', '-', '少量', '完整支持'],
        ['审批流', '-', '-', '支持'],
        ['部署方式', '云端', '云端', '云端 / 私有部署'],
      ]
    : [
        ['Capability', 'Free', 'Pro', 'Team'],
        ['Transcription & clips', 'Basic quota', 'Higher quota', 'Shared team quota'],
        ['Projects', 'Limited', 'Unlimited', 'Unlimited'],
        ['Asset search', 'Basic', 'Full', 'Full'],
        ['Multi-format packaging', 'Basic', 'Included', 'Included'],
        ['Team members', '-', 'Small team', 'Full support'],
        ['Approval flow', '-', '-', 'Included'],
        ['Deployment', 'Cloud', 'Cloud', 'Cloud / Private'],
      ];
  return (
    <>
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={dict.nav.pricing} title={dict.sections.pricingTitle} desc={dict.sections.pricingDesc} />
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            {dict.pricing.map((plan) => (
              <Card key={plan.name} className={plan.featured ? 'h-full border-slate-950 bg-slate-950 text-white shadow-2xl shadow-slate-300/50' : 'h-full bg-white shadow-sm'}>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold tracking-tight">{plan.name}</h3>
                    {plan.featured ? <Badge className="bg-white text-slate-950">{lang === 'zh' ? '最受欢迎' : 'Most popular'}</Badge> : null}
                  </div>
                  <div className="mt-5 text-4xl font-semibold tracking-tight">{plan.price}</div>
                  <p className={`mt-3 leading-7 ${plan.featured ? 'text-white/70' : 'text-slate-600'}`}>{plan.desc}</p>
                  <div className="mt-6 space-y-3">
                    {plan.points.map((point) => (
                      <div key={point} className="flex items-start gap-3"><CheckCircle2 className={`mt-0.5 h-5 w-5 ${plan.featured ? 'text-white' : 'text-slate-900'}`} /><span className={plan.featured ? 'text-white/90' : 'text-slate-700'}>{point}</span></div>
                    ))}
                  </div>
                  <Link href={`/${lang}/contact`}>
                    <Button className={`mt-8 w-full ${plan.featured ? 'bg-white text-slate-950 hover:bg-slate-100' : ''}`}>{plan.cta}</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle eyebrow={lang === 'zh' ? '套餐对比' : 'Comparison'} title={lang === 'zh' ? '先从适合自己的版本开始。' : 'Start with the tier that matches your workflow.'} desc={lang === 'zh' ? '随着内容体量和团队规模增长，再平滑升级。' : 'Upgrade smoothly as your volume and team size grow.'} />
          <Card className="overflow-hidden shadow-sm">
            <CardContent className="overflow-x-auto p-0">
              <table className="min-w-[760px] w-full text-left">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    {table[0].map((head) => (<th key={head} className="px-6 py-4 font-medium">{head}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {table.slice(1).map((row) => (
                    <tr key={row[0]} className="border-b border-slate-200 last:border-0">
                      {row.map((cell, idx) => (<td key={idx} className={`px-6 py-4 ${idx === 0 ? 'font-medium text-slate-900' : 'text-slate-600'}`}>{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}

export function FAQSections({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  return (
    <>
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle eyebrow={dict.nav.faq} title={dict.faq.title} desc={dict.faq.desc} />
          <div className="space-y-5">
            {dict.faq.items.map((item) => (
              <Card key={item[0]} className="bg-white shadow-sm">
                <CardContent className="flex items-start gap-4 p-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"><MessageSquare className="h-5 w-5" /></div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{item[0]}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{item[1]}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{lang === 'zh' ? '还有更具体的问题？' : 'Need more specific answers?'}</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">{lang === 'zh' ? '我们可以根据你的团队形态、内容类型和目标平台，给出更适合的使用建议。' : 'We can recommend a setup based on your team size, content type, and publishing workflow.'}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={`/${lang}/contact`}><Button>{lang === 'zh' ? '联系团队' : 'Contact sales'}</Button></Link>
            <Link href={`/${lang}/pricing`}><Button variant="outline">{lang === 'zh' ? '查看定价' : 'See pricing'}</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactSections({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const contactInfo = lang === 'zh'
    ? [
        ['商务咨询', 'hello@clipops.ai'],
        ['联系电话', '+86 400-800-1234'],
        ['服务范围', '个人创作者、工作室、MCN、品牌内容团队'],
        ['合作方式', '产品试用、团队演示、私有部署、定制方案'],
      ]
    : [
        ['Sales', 'hello@clipops.ai'],
        ['Phone', '+1 (800) 000-1234'],
        ['Best for', 'Solo creators, studios, agencies, content and brand teams'],
        ['Engagement models', 'Trial, live demo, private deployment, custom workflow'],
      ];
  const lowerTitle = lang === 'zh' ? '常见的咨询需求' : 'Common reasons teams reach out';
  const lowerDesc = lang === 'zh' ? '如果你遇到的是这些问题，说明我们很可能能帮上忙。' : 'If these sound familiar, there is a good chance ClipOps AI can help.';
  const lowerItems = lang === 'zh'
    ? [
        '一条长视频如何稳定拆成 10+ 条短视频',
        '如何把直播回放做成长期可复用素材库',
        '团队成员之间如何做审批、交接和导出',
        '如何针对视频号、B 站、YouTube 做多版本准备',
      ]
    : [
        'How to turn one long video into 10+ short clips consistently',
        'How to turn livestream archives into reusable content assets',
        'How to handle approvals, handoff, and export across multiple teammates',
        'How to prepare multi-version content for WeChat Channels, Bilibili, and YouTube',
      ];

  return (
    <>
      <section className="bg-slate-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Badge className="border-white/10 bg-white/10 text-white">{dict.nav.contact}</Badge>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight leading-[1.05] md:text-6xl">{dict.contact.title}</h1>
              <p className="mt-6 text-lg leading-8 text-white/70">{dict.contact.desc}</p>
              <div className="mt-10 space-y-4">
                {contactInfo.map((item, idx) => {
                  const Icon = contactIcons[idx];
                  return (
                    <div key={item[0]} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10"><Icon className="h-5 w-5" /></div>
                      <div>
                        <div className="font-medium">{item[0]}</div>
                        <div className="mt-1 text-white/70">{item[1]}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <ContactForm lang={lang} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow={lang === 'zh' ? '合作场景' : 'Typical conversations'} title={lowerTitle} desc={lowerDesc} />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {lowerItems.map((item) => (
              <Card key={item} className="h-full bg-white shadow-sm">
                <CardContent className="flex items-start gap-3 p-6">
                  <MessageSquare className="mt-1 h-5 w-5 shrink-0 text-slate-900" />
                  <p className="leading-7 text-slate-700">{item}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
