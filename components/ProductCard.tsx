'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCartStore } from '@/lib/store';
import { formatSAR } from '@/lib/vat';
import type { Product } from '@/lib/products';

/* ================================================================
   ProductCard — tactile candle card with burn time, scent notes trigger
   ================================================================ */

interface Props {
  product: Product;
  onInspect: (product: Product) => void;
}

export default function ProductCard({ product, onInspect }: Props) {
  const addToCart = useCartStore((s) => s.addToCart);
  const lang = useCartStore((s) => s.lang);
  const [added, setAdded] = useState(false);
  const isAr = lang === 'ar';

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const isGourmandNew = product.category === 'gourmand';

  return (
    <article
      className={`group bg-card border overflow-hidden transition-all duration-300
                 hover:shadow-[0_18px_40px_rgba(131,66,26,0.16)] hover:-translate-y-1.5 flex flex-col h-full
                 ${
                   isGourmandNew
                     ? 'border-gold/80 shadow-[0_10px_28px_rgba(234,171,66,0.18)] ring-1 ring-gold/30'
                     : 'border-border/80'
                 }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-mid">
        <Image
          src={product.image}
          alt={isAr ? `${product.nameAr} — ${product.scentAr}` : `${product.name} — ${product.scent}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Warm candlelight hover sheen */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 80%, rgba(234,171,66,0.22), transparent 65%)',
          }}
          aria-hidden="true"
        />

        {/* Top badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          {product.badge ? (
            <span className="bg-gold text-[#4A220A] text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 shadow-sm">
              {isAr ? product.badge.ar : product.badge.en}
            </span>
          ) : (
            <span />
          )}
          <span className="bg-paper/90 backdrop-blur-sm text-rust text-[11px] font-medium px-2.5 py-1 border border-border/60">
            🕯️ {product.burnHours}{isAr ? ' ساعة' : 'h'} • {product.weightGrams}g
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col text-center">
        <h3 className="font-heading text-rust text-lg font-semibold mb-1.5">
          {isAr ? product.nameAr : product.name}
        </h3>
        <p className="text-text-muted text-sm italic mb-4 line-clamp-2">
          {isAr ? product.scentAr : product.scent}
        </p>

        {/* Compact scent note preview */}
        <div className="mb-4 px-3 py-2 bg-paper-mid/80 border border-border/60 text-[11px] text-bronze/90">
          <span className="text-rust font-semibold">
            {isAr ? 'النوتات:' : 'Notes:'}{' '}
          </span>
          {isAr ? product.notes.top.ar : product.notes.top.en}
        </div>

        <div className="mt-auto">
          <p className="font-heading text-rust text-xl font-semibold mb-0.5">
            {formatSAR(product.price, lang)}
          </p>
          <p className="text-text-muted text-[11px] mb-4">
            {isAr ? 'شامل ضريبة القيمة المضافة 15%' : 'Includes 15% Saudi VAT'}
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAdd}
              className={`flex-1 py-2.5 px-4 text-xs uppercase tracking-[0.1em] font-semibold cursor-pointer
                          border transition-all duration-200
                          ${
                            added
                              ? 'bg-gold border-gold text-[#4A220A]'
                              : 'bg-rust border-rust text-white hover:bg-rust-deep'
                          }`}
              aria-label={`Add ${product.name} to cart`}
            >
              {added
                ? isAr ? '✓ أُضيفت للسلة' : '✓ Added'
                : isAr ? 'أضيفي للسلة' : 'Add to Cart'}
            </button>
            <button
              onClick={() => onInspect(product)}
              className="py-2.5 px-3 text-xs uppercase tracking-[0.08em] font-medium cursor-pointer
                         border border-border bg-transparent text-bronze hover:border-rust hover:text-rust transition-colors"
              aria-label={`View scent notes for ${product.name}`}
            >
              {isAr ? 'التفاصيل' : 'Notes'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
