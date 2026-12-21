'use client';

import { REVIEWS } from '@/lib/products';
import Reveal from '@/components/Reveal';
import { useCartStore } from '@/lib/store';

/* ================================================================
   Reviews — bilingual customer testimonials (with working reveal)
   ================================================================ */

export default function Reviews() {
  const lang = useCartStore((s) => s.lang);
  const isAr = lang === 'ar';

  return (
    <section id="reviews" className="py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <h2 className="font-heading text-rust text-2xl md:text-4xl text-center font-semibold mb-3 tracking-[0.08em] uppercase">
            {isAr ? 'كلمات من عملائنا' : 'Kind Words'}
          </h2>
          <p className="text-text-muted text-xs md:text-sm text-center uppercase tracking-[0.26em] mb-12">
            {isAr ? 'تجارب حقيقية مع شموع لامالايت' : 'What our customers say about Lamalight'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.author} delay={i * 120}>
              <div className="bg-card border border-border p-7 text-center h-full flex flex-col justify-between">
                <div>
                  <div className="text-gold text-base mb-3" aria-label={`${review.stars} out of 5 stars`}>
                    {'★'.repeat(review.stars)}
                  </div>
                  <p className="text-bronze italic text-sm leading-relaxed mb-5">
                    &ldquo;{isAr ? review.textAr : review.text}&rdquo;
                  </p>
                </div>
                <div>
                  <p className="font-heading text-rust text-sm font-semibold tracking-wide uppercase">
                    — {isAr ? review.authorAr : review.author}
                  </p>
                  <p className="text-text-muted text-xs mt-0.5">
                    {isAr ? review.cityAr : review.city}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
