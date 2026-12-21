'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';

/* ================================================================
   Hero — interactive candle ambiance, embers, bilingual copy, dual CTA
   ================================================================ */

const EMBERS = [
  { left: '14%', bottom: '18%', delay: '0s', size: 6 },
  { left: '28%', bottom: '24%', delay: '1.6s', size: 4 },
  { left: '46%', bottom: '12%', delay: '3.1s', size: 5 },
  { left: '68%', bottom: '20%', delay: '0.9s', size: 6 },
  { left: '82%', bottom: '15%', delay: '2.4s', size: 4 },
];

export default function Hero() {
  const lang = useCartStore((s) => s.lang);
  const candlelightMode = useCartStore((s) => s.candlelightMode);
  const toggleCandlelight = useCartStore((s) => s.toggleCandlelight);
  const isAr = lang === 'ar';

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-[72px] flex items-center justify-center overflow-hidden"
      aria-label="Hero banner"
    >
      {/* Background image */}
      <Image
        src="/images/french-window-candle.jpg"
        alt=""
        fill
        className={`object-cover transition-all duration-700 ${
          candlelightMode ? 'brightness-[0.38] saturate-125 scale-105' : 'brightness-95'
        }`}
        priority
        aria-hidden="true"
      />

      {/* Atmospheric overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          background: candlelightMode
            ? 'radial-gradient(circle at 50% 42%, rgba(234,171,66,0.22) 0%, rgba(22,16,11,0.82) 60%, rgba(16,11,8,0.95) 100%)'
            : 'linear-gradient(180deg, rgba(244,237,224,0.58) 0%, rgba(244,237,224,0.72) 55%, rgba(244,237,224,0.92) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Warm radial candle glow behind logo */}
      <div
        className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full pointer-events-none
                   motion-safe:animate-candle-flicker"
        style={{
          background: candlelightMode
            ? 'radial-gradient(circle, rgba(240,178,67,0.42) 0%, rgba(234,171,66,0.16) 40%, transparent 72%)'
            : 'radial-gradient(circle, rgba(254,241,199,0.95) 0%, rgba(254,241,199,0.35) 38%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Floating warm embers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {EMBERS.map((e, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-gold/80 blur-[1px] motion-safe:animate-ember-float"
            style={{
              left: e.left,
              bottom: e.bottom,
              width: e.size,
              height: e.size,
              animationDelay: e.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto py-12">
        {/* Craft badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/80 bg-paper-mid/80 backdrop-blur-sm text-xs tracking-[0.16em] uppercase text-rust mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          {isAr ? 'مصبوبة يدويًا في حائل • شمع صويا 100%' : 'Hand-Poured in Hail • 100% Natural Soy Wax'}
        </div>

        <Image
          src="/lamalight-logo-transparent.png"
          alt="Lamalight — Handcrafted Aromatic Blends"
          width={220}
          height={220}
          className="mx-auto mb-5 w-[160px] md:w-[185px] h-auto motion-safe:animate-candle-flicker"
          priority
        />

        <h1 className="font-script text-rust-deep text-5xl md:text-7xl font-normal mb-4 tracking-wide leading-tight">
          {isAr ? 'أضيئي مساحتك بدفءٍ هادئ' : 'Light Your Space'}
        </h1>

        <p className="text-bronze/90 text-sm md:text-base max-w-lg mx-auto mb-8 leading-relaxed">
          {isAr
            ? 'شموع صويا فاخرة بلمسات نباتية وعطور متوازنة، مع أكاديمية تفاعلية من 10 دروس مصوّرة لصناعة الشموع في المنزل.'
            : 'Small-batch botanical soy candles crafted for warm Saudi homes — plus our interactive 10-lesson home candle-making academy.'}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-8 max-w-md sm:max-w-none mx-auto">
          <Link
            href="#shop"
            className="inline-flex items-center justify-center bg-gold text-[#4A220A] font-semibold px-8 py-3.5
                       text-xs md:text-sm uppercase tracking-[0.12em] no-underline transition-all
                       hover:bg-amber hover:shadow-[0_8px_24px_rgba(234,171,66,0.35)]"
          >
            {isAr ? 'تسوّقي المجموعة' : 'Shop Collection'}
          </Link>
          <Link
            href="#academy"
            className="inline-flex items-center justify-center gap-2 border border-rust bg-paper-mid/75 backdrop-blur-sm
                       text-rust font-semibold px-7 py-3.5 text-xs md:text-sm uppercase tracking-[0.1em]
                       no-underline transition-all hover:bg-rust hover:text-white"
          >
            <span aria-hidden="true">▶</span>
            {isAr ? 'تعلّمي صناعة الشموع (10 فيديوهات)' : 'Learn Candle Making (10 Videos)'}
          </Link>
        </div>

        {/* Interactive Ambiance Switcher Pill */}
        <button
          onClick={toggleCandlelight}
          className="inline-flex items-center gap-2 text-xs text-text-muted hover:text-rust bg-transparent border-0 cursor-pointer transition-colors"
        >
          <span>{candlelightMode ? '✨' : '🕯️'}</span>
          <span className="underline underline-offset-4">
            {candlelightMode
              ? isAr ? 'العودة إلى إضاءة الأتيليه النهارية' : 'Switch back to Sunlit Atelier'
              : isAr ? 'جرّبي إضاءة الشموع المسائية' : 'Dim the lights — try Candlelight Evening mode'}
          </span>
        </button>
      </div>
    </section>
  );
}
