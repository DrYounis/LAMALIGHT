'use client';

import { useState, useSyncExternalStore } from 'react';
import { useCartStore } from '@/lib/store';
import { extractVAT, formatSAR } from '@/lib/vat';

/* ================================================================
   CheckoutModal — fixed Apple Pay VAT math + real /api/checkout flow
   ================================================================ */

export default function CheckoutModal() {
  const checkoutOpen = useCartStore((s) => s.checkoutOpen);
  const setCheckoutOpen = useCartStore((s) => s.setCheckoutOpen);
  const cart = useCartStore((s) => s.cart);
  const clearCart = useCartStore((s) => s.clearCart);
  const lang = useCartStore((s) => s.lang);
  const isAr = lang === 'ar';

  const applePayAvailable = useSyncExternalStore(
    () => () => {},
    () => {
      if (typeof window !== 'undefined' && 'ApplePaySession' in window) {
        const ap = window as unknown as { ApplePaySession: { canMakePayments: () => boolean } };
        return ap.ApplePaySession?.canMakePayments() ?? false;
      }
      return false;
    },
    () => false
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const totalInclVAT = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const { subtotal, vat } = extractVAT(totalInclVAT);

  const handleClose = () => {
    setCheckoutOpen(false);
    setError(null);
    setConfirmedRef(null);
  };

  const handleApplePay = () => {
    if (cart.length === 0 || !applePayAvailable) return;

    // Fix: use pre-VAT item amounts so lineItems + VAT 15% === totalInclVAT
    const lineItems = cart.map((item) => {
      const itemExcl = extractVAT(item.product.price * item.qty).subtotal;
      return {
        label: `${item.product.name} ×${item.qty}`,
        amount: itemExcl.toFixed(2),
      };
    });
    lineItems.push({ label: 'VAT 15%', amount: vat.toFixed(2) });

    const paymentRequest = {
      countryCode: 'SA',
      currencyCode: 'SAR',
      supportedNetworks: ['mada', 'visa', 'masterCard', 'amex'],
      merchantCapabilities: ['supports3DS'],
      total: { label: 'Lamalight', amount: totalInclVAT.toFixed(2), type: 'final' },
      lineItems,
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const APS = (window as any).ApplePaySession;
    const session = new APS(6, paymentRequest);

    session.onvalidatemerchant = () => {
      console.warn('[Apple Pay] Merchant validation triggered. Connect Moyasar/Tap/HyperPay.');
    };
    session.onpaymentauthorized = () => {
      console.warn('[Apple Pay] Payment authorized. Connect Moyasar/Tap/HyperPay.');
    };
    session.onpaymentmethodselected = () => {
      session.completePaymentMethodSelection({
        newTotal: { label: 'Lamalight', amount: totalInclVAT.toFixed(2), type: 'final' },
        newLineItems: lineItems,
      });
    };
    session.onshippingcontactselected = () => {
      session.completeShippingContactSelection({
        newTotal: { label: 'Lamalight', amount: totalInclVAT.toFixed(2), type: 'final' },
        newLineItems: lineItems,
        newShippingMethods: [],
      });
    };
    session.begin();
  };

  const handleCardCheckout = async () => {
    setError(null);
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError(
        isAr
          ? 'يرجى تعبئة الاسم والبريد الإلكتروني ورقم الجوال.'
          : 'Please fill in your name, email, and phone number.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          cart: cart.map((item) => ({ productId: item.product.id, qty: item.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Checkout failed.');
      } else {
        setConfirmedRef(data.orderRef);
        clearCart();
      }
    } catch {
      setError(isAr ? 'تعذّر الاتصال بالخادم، حاولي مجددًا.' : 'Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!checkoutOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-card border border-border w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'إتمام الطلب' : 'Checkout'}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-heading text-rust text-lg font-semibold tracking-[0.08em] uppercase m-0">
            {isAr ? 'إتمام الطلب' : 'Checkout'}
          </h2>
          <button
            onClick={handleClose}
            className="text-text-muted hover:text-rust bg-transparent border-0 cursor-pointer text-xl leading-none p-1"
            aria-label="Close checkout"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {confirmedRef ? (
            <div className="text-center py-6 space-y-3">
              <div className="text-4xl">🕯️</div>
              <h3 className="font-heading text-rust text-xl font-semibold">
                {isAr ? 'تم استلام طلبكِ بنجاح' : 'Order Received'}
              </h3>
              <p className="text-sm text-bronze">
                {isAr ? 'رقم الطلب المرجعي:' : 'Reference Number:'}{' '}
                <strong className="text-rust">{confirmedRef}</strong>
              </p>
              <p className="text-xs text-text-muted">
                {isAr
                  ? 'وضع تجريبي — اربطي بوابة ميسّر أو تاب للدفع المباشر.'
                  : 'Demo confirmation — connect Moyasar, Tap, or HyperPay for live charges.'}
              </p>
              <button
                onClick={handleClose}
                className="mt-2 bg-rust text-white px-6 py-2.5 text-xs uppercase tracking-wider font-semibold border-0 cursor-pointer hover:bg-rust-deep"
              >
                {isAr ? 'العودة للمتجر' : 'Back to Store'}
              </button>
            </div>
          ) : (
            <>
              <div className="text-sm space-y-1.5 bg-paper-mid p-4 border border-border">
                <div className="flex justify-between">
                  <span className="text-text-muted">{isAr ? 'المجموع الفرعي' : 'Subtotal (excl. VAT)'}</span>
                  <span>{formatSAR(subtotal, lang)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">{isAr ? 'ضريبة القيمة المضافة 15%' : 'VAT 15%'}</span>
                  <span>{formatSAR(vat, lang)}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-rust border-t border-border pt-2 mt-1">
                  <span>{isAr ? 'الإجمالي' : 'Total (VAT included)'}</span>
                  <span>{formatSAR(totalInclVAT, lang)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs uppercase tracking-wider text-text-muted mb-1">
                    {isAr ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-border bg-paper-mid text-bronze px-3 py-2 text-sm focus:outline-none focus:border-rust"
                    placeholder={isAr ? 'الاسم الكامل' : 'Your name'}
                  />
                </div>
                <div>
                  <label htmlFor="checkout-email" className="block text-xs uppercase tracking-wider text-text-muted mb-1">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-border bg-paper-mid text-bronze px-3 py-2 text-sm focus:outline-none focus:border-rust"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs uppercase tracking-wider text-text-muted mb-1">
                    {isAr ? 'رقم الجوال' : 'Phone'}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-border bg-paper-mid text-bronze px-3 py-2 text-sm focus:outline-none focus:border-rust"
                    placeholder="+966 5X XXX XXXX"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-600 bg-red-500/10 border border-red-500/30 px-3 py-2">
                  {error}
                </p>
              )}

              {applePayAvailable && (
                <button
                  className="apple-pay-button w-full"
                  onClick={handleApplePay}
                  aria-label="Pay with Apple Pay"
                />
              )}

              <button
                onClick={handleCardCheckout}
                disabled={submitting || cart.length === 0}
                className="w-full bg-rust text-white py-3 text-xs md:text-sm uppercase tracking-[0.1em]
                           font-semibold cursor-pointer border-0 hover:bg-rust-deep transition-colors
                           disabled:opacity-50"
              >
                {submitting
                  ? isAr ? 'جارٍ التأكيد...' : 'Processing...'
                  : isAr ? 'تأكيد الطلب والدفع بالبطاقة' : 'Pay by Card (mada / Visa)'}
              </button>

              <p className="text-text-muted text-[11px] text-center">
                🔒 {isAr ? 'دفع آمن متوافق مع مدى وفيزا وماستركارد' : 'Secured for Saudi Payment Gateways (mada, Visa, Mastercard)'}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
