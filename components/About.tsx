'use client';

import Reveal from '@/components/Reveal';
import BrandDivider from '@/components/BrandDivider';
import { useCartStore } from '@/lib/store';

/* ================================================================
   About — brand story + 3 craft pillars (with working scroll-reveal)
   ================================================================ */

const PILLARS = [
  {
    icon: '🌿',
    enTitle: '100% Natural Soy Wax',
    arTitle: 'شمع صويا طبيعي 100%',
    enDesc: 'Clean, slow-burning vegetable wax with zero paraffin, phthalates, or parabens.',
    arDesc: 'شمع نباتي نقي بطيء الاحتراق وخالٍ تمامًا من البارافين والفثالات والبارابين.',
  },
  {
    icon: '🔥',
    enTitle: 'Lead-Free Cotton Wicks',
    arTitle: 'فتائل قطنية خالية من الرصاص',
    enDesc: 'Precision-sized to each vessel diameter for an even melt pool and zero soot.',
    arDesc: 'مختارة بدقة حسب قطر كل وعاء لاحتراق متوازن بلا دخان أسود.',
  },
  {
    icon: '✨',
    enTitle: 'Small-Batch Poured in Hail',
    arTitle: 'تُصبّ يدويًا في حائل',
    enDesc: 'Cured for 14 days so every botanical note blooms softly across your home.',
    arDesc: 'تُعتّق 14 يومًا لتتفتح النوتات العطرية بنعومة وتملأ أرجاء منزلك.',
  },
];

export default function About() {
  const lang = useCartStore((s) => s.lang);
  const isAr = lang === 'ar';

  return (
    <section id="about" className="py-24 md:py-28 bg-card border-y border-border/70">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-rust text-2xl md:text-4xl font-semibold mb-3 tracking-[0.08em] uppercase">
              {isAr ? 'قصتنا وحِرفتنا' : 'Our Story'}
            </h2>
            <p className="text-text-muted text-xs md:text-sm uppercase tracking-[0.26em] mb-8">
              {isAr ? 'فنّ الحياة الهادئة، مصبوبًا في الشمع' : 'The art of slow living, captured in wax'}
            </p>
            <BrandDivider />

            <div className="mt-8 space-y-5 text-bronze leading-relaxed text-base">
              {isAr ? (
                <>
                  <p>
                    وُلدت <strong className="text-rust">لامالايت</strong> من قناعة بسيطة: الشمعة ليست مجرد لهب،
                    بل لحظة تحوّل هدوء المكان. تُصبّ كل شمعة لدينا يدويًا على دفعات صغيرة من شمع الصويا
                    الطبيعي 100% مع فتائل قطنية نقية وزيوت عطرية مختارة بعناية.
                  </p>
                  <p>
                    نؤمن بالجودة قبل الكثرة؛ نطوّر كل توليفة عطرية على مدى أسابيع لتصل إليكِ متوازنة
                    ودافئة، وتمنح منزلكِ حضورًا هادئًا يدوم طويلًا.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Lamalight was born from a simple belief: that a candle should do more than just burn.
                    It should transform a room. Every Lamalight candle is hand-poured in small batches using
                    100% natural soy wax, lead-free cotton wicks, and premium fragrance oils. No parabens,
                    no phthalates, no shortcuts.
                  </p>
                  <p>
                    We believe in quality over quantity. Each scent is carefully developed over weeks —
                    layered, balanced, and never overwhelming. Just pure, clean fragrance that fills your
                    home with warmth.
                  </p>
                </>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.enTitle} delay={i * 100}>
              <div className="bg-paper-mid border border-border p-6 text-center h-full">
                <div className="text-2xl mb-3" aria-hidden="true">
                  {pillar.icon}
                </div>
                <h3 className="font-heading text-rust text-base font-semibold mb-2">
                  {isAr ? pillar.arTitle : pillar.enTitle}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {isAr ? pillar.arDesc : pillar.enDesc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
