'use client';

import { useState } from 'react';
import { CANDLE_LESSONS, type CandleLesson } from '@/lib/lessons';
import { useCartStore } from '@/lib/store';
import BrandDivider from '@/components/BrandDivider';
import Reveal from '@/components/Reveal';

/* ================================================================
   CandleAcademy — 10-subject home candle-making hub
   Includes custom frame-by-frame motion-graphics videos + curated guides
   ================================================================ */

const LEVEL_LABELS = {
  beginner: { en: 'Beginner', ar: 'مبتدئ' },
  intermediate: { en: 'Intermediate', ar: 'متوسط' },
  artisan: { en: 'Artisan', ar: 'احترافي' },
};

export default function CandleAcademy() {
  const lang = useCartStore((s) => s.lang);
  const isAr = lang === 'ar';
  const [activeLesson, setActiveLesson] = useState<CandleLesson>(CANDLE_LESSONS[0]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);

  const toggleCompleted = (id: number) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round((completedIds.length / CANDLE_LESSONS.length) * 100);

  return (
    <section id="academy" className="py-24 md:py-28 bg-paper-mid/70 border-y border-border/70">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold/20 border border-gold/50 text-rust text-[11px] font-semibold uppercase tracking-[0.18em] mb-4">
              {isAr ? 'أكاديمية لامالايت • 10 دروس مصوّرة' : 'Lamalight Academy • 10 Motion Lessons'}
            </span>
            <h2 className="font-heading text-rust text-2xl md:text-4xl font-semibold mb-3 tracking-[0.06em] uppercase">
              {isAr ? 'تعلّمي صناعة الشموع في المنزل' : 'Learn to Make Candles at Home'}
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed mb-8">
              {isAr
                ? 'منهج عملي من 10 مواضيع أساسية يجمع فيديوهات موشن جرافيك تشرح كل فكرة بصريًا مع خطوات دقيقة ومراجع عالمية موثوقة.'
                : 'A 10-subject visual curriculum pairing custom frame-by-frame motion-graphics videos with step-by-step formulas and curated photo/video references.'}
            </p>
            <BrandDivider />
          </div>
        </Reveal>

        {/* Progress Bar */}
        <div className="mt-8 mb-8 max-w-xl mx-auto bg-card border border-border p-3.5 flex items-center justify-between gap-4">
          <div className="text-xs text-bronze font-medium">
            {isAr
              ? `التقدّم: ${completedIds.length} من 10 دروس مكتملة`
              : `Progress: ${completedIds.length} / 10 lessons completed`}
          </div>
          <div className="flex-1 h-2 bg-paper rounded-full overflow-hidden max-w-[200px]">
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-bold text-rust">{progressPct}%</span>
        </div>

        {/* Main Studio Layout: Swipeable strip on mobile + sidebar on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 10-Subject Curriculum Selector */}
          <div className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible lg:max-h-[680px] lg:overflow-y-auto pb-2 lg:pb-0 lg:pe-1 snap-x">
            {CANDLE_LESSONS.map((lesson) => {
              const isActive = lesson.id === activeLesson.id;
              const isDone = completedIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                  className={`min-w-[235px] sm:min-w-[260px] lg:min-w-0 lg:w-full snap-start shrink-0 text-start p-3.5 border transition-all cursor-pointer flex items-start gap-3
                              ${
                                isActive
                                  ? 'bg-card border-rust shadow-[0_6px_20px_rgba(131,66,26,0.12)]'
                                  : 'bg-card/60 border-border hover:border-copper hover:bg-card'
                              }`}
                >
                  <span
                    className={`w-8 h-8 shrink-0 flex items-center justify-center text-xs font-bold border
                                ${
                                  isDone
                                    ? 'bg-gold text-[#4A220A] border-gold'
                                    : isActive
                                    ? 'bg-rust text-white border-rust'
                                    : 'bg-paper-mid text-rust border-border'
                                }`}
                  >
                    {isDone ? '✓' : lesson.code}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-text-muted font-semibold">
                        {isAr ? LEVEL_LABELS[lesson.level].ar : LEVEL_LABELS[lesson.level].en}
                      </span>
                      <span className="text-[10px] font-mono text-rust bg-gold/20 px-1.5 py-0.5">
                        {isAr ? lesson.keyMetricAr : lesson.keyMetric}
                      </span>
                    </div>
                    <p className="font-heading text-sm font-semibold text-bronze leading-snug">
                      {isAr ? lesson.titleAr : lesson.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Lesson Stage: Portrait TikTok Reel Player + Steps + Curated Links */}
          <div className="lg:col-span-7 bg-card border border-border overflow-hidden shadow-lg">
            {/* Portrait 9:16 TikTok Video Stage */}
            <div className="relative bg-[#140D08] py-4 px-4 flex flex-col items-center justify-center border-b border-border">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/16] rounded-xl overflow-hidden shadow-2xl border border-gold/30 bg-black">
                <video
                  key={activeLesson.videoUrl}
                  src={activeLesson.videoUrl}
                  poster={activeLesson.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 start-3 pointer-events-none bg-black/70 backdrop-blur-sm text-gold text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-gold/30 rounded-full">
                  {isAr ? `درس ${activeLesson.code} • 9:16 تيك توك` : `Lesson ${activeLesson.code} • 9:16 TikTok`}
                </div>
              </div>

              {/* Direct TikTok Follow & Order via DM CTA */}
              <a
                href="https://www.tiktok.com/@lamalight"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-[#4A220A]
                           text-xs font-bold tracking-wide no-underline hover:bg-amber transition-colors shadow-md"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
                </svg>
                <span>
                  {isAr ? 'تابعي @lamalight واطلبي عبر رسائل تيك توك' : 'Follow @lamalight • Order via TikTok DM'}
                </span>
              </a>
            </div>

            {/* Lesson Details */}
            <div className="p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-[0.14em] mb-1">
                    {isAr ? activeLesson.visualStoryAr : activeLesson.visualStory}
                  </p>
                  <h3 className="font-heading text-rust text-xl md:text-2xl font-semibold">
                    {isAr ? activeLesson.titleAr : activeLesson.title}
                  </h3>
                </div>
                <button
                  onClick={() => toggleCompleted(activeLesson.id)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors
                              ${
                                completedIds.includes(activeLesson.id)
                                  ? 'bg-gold border-gold text-[#4A220A]'
                                  : 'bg-transparent border-border text-bronze hover:border-rust hover:text-rust'
                              }`}
                >
                  {completedIds.includes(activeLesson.id)
                    ? isAr ? '✓ مكتمل' : '✓ Completed'
                    : isAr ? 'تحديد كمكتمل' : 'Mark Complete'}
                </button>
              </div>

              <p className="text-bronze/90 text-sm leading-relaxed">
                {isAr ? activeLesson.summaryAr : activeLesson.summary}
              </p>

              {/* Step-by-Step Instructions */}
              <div>
                <h4 className="font-heading text-rust text-xs uppercase tracking-[0.16em] font-semibold mb-3">
                  {isAr ? 'خطوات التطبيق المنزلي' : 'Step-by-Step Home Guide'}
                </h4>
                <ol className="space-y-2.5 list-none m-0 p-0">
                  {activeLesson.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-bronze">
                      <span className="w-6 h-6 shrink-0 rounded-full bg-paper-mid border border-border text-rust text-xs font-bold flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{isAr ? step.ar : step.en}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Pro Tip / Safety Callout */}
              <div className="bg-paper-mid border-s-4 border-gold p-4 text-sm">
                <p className="font-semibold text-rust text-xs uppercase tracking-[0.12em] mb-1">
                  {isAr ? '💡 نصيحة الحِرفية' : '💡 Atelier Pro Tip'}
                </p>
                <p className="text-bronze/90 leading-relaxed">
                  {isAr ? activeLesson.proTip.ar : activeLesson.proTip.en}
                </p>
              </div>

              {/* Curated External Photo & Video Sources */}
              <div className="pt-2 border-t border-border">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted mb-2.5">
                  {isAr ? 'مراجع تعليمية بالصور والفيديو' : 'Curated Photo & Video Tutorials'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeLesson.resources.map((res) => (
                    <a
                      key={res.url + res.title}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-paper-mid border border-border
                                 text-xs text-rust hover:border-rust hover:bg-rust hover:text-white transition-colors no-underline"
                    >
                      <span>{res.type === 'video' ? '🎬' : res.type === 'safety' ? '🛡️' : '📸'}</span>
                      <span>{isAr ? res.titleAr : res.title}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
