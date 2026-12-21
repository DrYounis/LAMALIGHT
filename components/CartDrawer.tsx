'use client';

import Image from 'next/image';
import { useCartStore } from '@/lib/store';
import { extractVAT, formatSAR } from '@/lib/vat';

/* ================================================================
   CartDrawer — slide-in cart with thumbnails, bilingual EN/AR, & VAT
   ================================================================ */

export default function CartDrawer() {
  const cart = useCartStore((s) => s.cart);
  const cartOpen = useCartStore((s) => s.cartOpen);
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const setCheckoutOpen = useCartStore((s) => s.setCheckoutOpen);
  const addToCart = useCartStore((s) => s.addToCart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const decreaseQty = useCartStore((s) => s.decreaseQty);
  const lang = useCartStore((s) => s.lang);
  const isAr = lang === 'ar';

  const totalInclVAT = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const { subtotal, vat } = extractVAT(totalInclVAT);

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      {cartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed top-0 end-0 z-50 h-full w-full max-w-sm bg-card border-s border-border shadow-2xl
                    transform transition-transform duration-300 ease-in-out
                    ${cartOpen ? 'translate-x-0' : isAr ? '-translate-x-full' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'سلة التسوق' : 'Shopping cart'}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-heading text-rust text-lg font-semibold tracking-[0.08em] uppercase m-0">
            {isAr ? 'سلة التسوق' : 'Your Cart'}
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="text-text-muted hover:text-rust bg-transparent border-0 cursor-pointer text-xl leading-none p-1"
            aria-label={isAr ? 'إغلاق السلة' : 'Close cart'}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col h-[calc(100%-58px)]">
          <div className="flex-1 overflow-y-auto px-5">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-text-muted">
                <p className="text-3xl mb-3 opacity-60">🕯️</p>
                <p className="text-sm">{isAr ? 'سلتكِ فارغة حاليًا.' : 'Your cart is empty.'}</p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-3 text-xs uppercase tracking-wider text-rust hover:text-gold
                             bg-transparent border-0 cursor-pointer underline"
                >
                  {isAr ? 'تصفّحي الشموع' : 'Browse Candles'}
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-border list-none m-0 p-0">
                {cart.map((item) => (
                  <li key={item.product.id} className="flex items-center gap-3 py-4">
                    <div className="relative w-12 h-12 shrink-0 overflow-hidden border border-border">
                      <Image
                        src={item.product.image}
                        alt={isAr ? item.product.nameAr : item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-bronze truncate">
                        {isAr ? item.product.nameAr : item.product.name}
                      </p>
                      <p className="text-xs text-text-muted">
                        {formatSAR(item.product.price, lang)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => decreaseQty(item.product.id)}
                        className="w-7 h-7 border border-border bg-paper-mid text-bronze text-sm flex items-center
                                   justify-center cursor-pointer hover:border-rust transition-colors"
                        aria-label={`Decrease ${item.product.name} quantity`}
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                      <button
                        onClick={() => addToCart(item.product)}
                        className="w-7 h-7 border border-border bg-paper-mid text-bronze text-sm flex items-center
                                   justify-center cursor-pointer hover:border-rust transition-colors"
                        aria-label={`Increase ${item.product.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 bg-transparent border-0 cursor-pointer p-1 hover:text-red-700 transition-colors"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-border px-5 py-4 space-y-1.5 text-sm bg-paper-mid/50">
              <div className="flex justify-between">
                <span className="text-text-muted">{isAr ? 'المجموع الفرعي (قبل الضريبة)' : 'Subtotal (excl. VAT)'}</span>
                <span>{formatSAR(subtotal, lang)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">{isAr ? 'ضريبة القيمة المضافة 15%' : 'VAT 15%'}</span>
                <span>{formatSAR(vat, lang)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-rust border-t border-border pt-2 mt-1">
                <span>{isAr ? 'الإجمالي (شامل الضريبة)' : 'Total (VAT included)'}</span>
                <span>{formatSAR(totalInclVAT, lang)}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full mt-3 bg-rust text-white py-3 text-xs md:text-sm uppercase
                           tracking-[0.1em] font-semibold cursor-pointer border-0
                           hover:bg-rust-deep transition-colors"
              >
                {isAr ? 'إتمام الطلب' : 'Proceed to Checkout'}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
