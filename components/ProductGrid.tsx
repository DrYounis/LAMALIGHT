'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import BrandDivider from '@/components/BrandDivider';
import Reveal from '@/components/Reveal';
import { PRODUCTS, type Product, type ProductCategory } from '@/lib/products';
import { useCartStore } from '@/lib/store';
import { formatSAR } from '@/lib/vat';

/* ================================================================
   ProductGrid — filterable candle gallery + Scent Pyramid Quick-View
   ================================================================ */

const CATEGORIES: { id: ProductCategory; en: string; ar: string }[] = [
  { id: 'all', en: 'All Candles', ar: 'جميع الشموع' },
  { id: 'gourmand', en: 'Dessert & Gourmand', ar: 'شموع الحلويات' },
  { id: 'floral', en: 'Botanical & Floral', ar: 'زهرية ونباتية' },
  { id: 'custom', en: 'Personalized', ar: 'مخصّصة بالاسم' },
  { id: 'gifts', en: 'Gift Boxes', ar: 'صناديق الإهداء' },
];

export default function ProductGrid() {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [selected, setSelected] = useState<Product | null>(null);
  const lang = useCartStore((s) => s.lang);
  const addToCart = useCartStore((s) => s.addToCart);
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const isAr = lang === 'ar';

  const filtered =
    category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  return (
    <section id="shop" className="py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <h2 className="font-heading text-rust text-2xl md:text-4xl text-center font-semibold mb-3 tracking-[0.08em] uppercase">
            {isAr ? 'مجموعة الشموع الفاخرة' : 'Our Collection'}
          </h2>
          <p className="text-text-muted text-xs md:text-sm text-center uppercase tracking-[0.26em] mb-8">
            {isAr
              ? 'مصبوبة يدويًا على دفعات صغيرة من شمع الصويا الطبيعي'
              : 'Small-batch soy candles, poured with natural botanicals'}
          </p>
          <BrandDivider />
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.1em] font-medium cursor-pointer
                            border transition-all
                            ${
                              active
                                ? 'bg-rust text-white border-rust'
                                : 'bg-paper-mid text-bronze border-border hover:border-rust hover:text-rust'
                            }`}
              >
                {isAr ? cat.ar : cat.en}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, i) => (
            <Reveal key={product.id} delay={i * 90}>
              <ProductCard product={product} onInspect={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Scent Pyramid Quick-View Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-card border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? selected.nameAr : selected.name}
          >
            <div className="relative min-h-[260px] bg-paper-mid">
              <Image
                src={selected.image}
                alt={isAr ? selected.nameAr : selected.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6 flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-heading text-rust text-xl font-semibold">
                  {isAr ? selected.nameAr : selected.name}
                </h3>
                <button
                  onClick={() => setSelected(null)}
                  className="text-text-muted hover:text-rust bg-transparent border-0 cursor-pointer text-lg leading-none p-1"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <p className="text-bronze/90 text-sm leading-relaxed mb-4">
                {isAr ? selected.descriptionAr : selected.description}
              </p>

              {/* Scent Pyramid */}
              <div className="bg-paper-mid border border-border p-3.5 mb-5 space-y-2 text-xs">
                <p className="font-heading text-rust uppercase tracking-[0.14em] text-[11px] font-semibold mb-2">
                  {isAr ? 'الهرم العطري' : 'Fragrance Pyramid'}
                </p>
                <div className="flex justify-between gap-2 border-b border-border/60 pb-1.5">
                  <span className="text-text-muted">{isAr ? 'القمة' : 'Top'}</span>
                  <span className="text-bronze font-medium">{isAr ? selected.notes.top.ar : selected.notes.top.en}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-border/60 pb-1.5">
                  <span className="text-text-muted">{isAr ? 'القلب' : 'Heart'}</span>
                  <span className="text-bronze font-medium">{isAr ? selected.notes.heart.ar : selected.notes.heart.en}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-text-muted">{isAr ? 'القاعدة' : 'Base'}</span>
                  <span className="text-bronze font-medium">{isAr ? selected.notes.base.ar : selected.notes.base.en}</span>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 pt-2 border-t border-border">
                <div>
                  <p className="font-heading text-rust text-lg font-bold">
                    {formatSAR(selected.price, lang)}
                  </p>
                  <p className="text-[11px] text-text-muted">
                    🕯️ {selected.burnHours}{isAr ? ' ساعة احتراق' : ' hrs burn'} • {selected.weightGrams}g
                  </p>
                </div>
                <button
                  onClick={() => {
                    addToCart(selected);
                    setSelected(null);
                    setCartOpen(true);
                  }}
                  className="bg-rust text-white px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold
                             border-0 cursor-pointer hover:bg-rust-deep transition-colors"
                >
                  {isAr ? 'أضيفي للسلة' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
