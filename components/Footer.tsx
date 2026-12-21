'use client';

import { useCartStore } from '@/lib/store';

/* ================================================================
   Footer — bilingual contact info, Hail SA origin, socials
   ================================================================ */

export default function Footer() {
  const lang = useCartStore((s) => s.lang);
  const isAr = lang === 'ar';

  return (
    <footer id="contact" className="bg-[#6B3512] text-white/85 py-14 text-sm">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h5 className="font-heading text-white text-base font-semibold tracking-[0.1em] uppercase mb-3">
            {isAr ? 'لامالايت' : 'Lamalight'}
          </h5>
          <p className="leading-relaxed">
            {isAr ? (
              <>
                شموع صويا مصبوبة يدويًا في حائل، المملكة العربية السعودية.
                <br />
                روائح ناعمة، مكونات طبيعية، وأكاديمية لتعليم صناعة الشموع في المنزل.
              </>
            ) : (
              <>
                Hand-poured in Hail, Saudi Arabia.
                <br />
                Natural soy wax. Minimalist scents. Home Candle-Making Academy.
              </>
            )}
          </p>
        </div>

        {/* Contact */}
        <div>
          <h5 className="font-heading text-white text-base font-semibold tracking-[0.1em] uppercase mb-3">
            {isAr ? 'تواصل معنا' : 'Contact'}
          </h5>
          <p className="space-y-1.5">
            <span className="block">
              <span className="inline-block w-5">✉</span> hello@lamalight.sa
            </span>
            <span className="block" dir="ltr">
              <span className="inline-block w-5">☏</span> +966 59 041 4349
            </span>
            <span className="block">
              <span className="inline-block w-5">⌂</span>{' '}
              {isAr ? 'حائل، المملكة العربية السعودية' : 'Hail, Saudi Arabia'}
            </span>
          </p>
        </div>

        {/* Social */}
        <div>
          <h5 className="font-heading text-white text-base font-semibold tracking-[0.1em] uppercase mb-3">
            {isAr ? 'تابعينا' : 'Follow Us'}
          </h5>
          <div className="flex gap-4 text-xl">
            <a
              href="https://www.tiktok.com/@lamalight"
              aria-label="TikTok"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 hover:text-gold transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <hr className="border-white/15 my-8 max-w-6xl mx-4 md:mx-auto" />
      <p className="text-center text-white/60 text-xs">
        &copy; {new Date().getFullYear()} Lamalight. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
      </p>
    </footer>
  );
}
