'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/store';

/* ================================================================
   Navbar — sticky nav, EN/AR RTL sync, Candlelight mode, & Cart
   ================================================================ */

const NAV_LINKS = [
  { href: '#home', en: 'Home', ar: 'الرئيسية' },
  { href: '#shop', en: 'Collection', ar: 'المجموعة' },
  { href: '#academy', en: 'Candle Academy', ar: 'أكاديمية الشموع' },
  { href: '#about', en: 'Our Story', ar: 'قصتنا' },
  { href: '#reviews', en: 'Reviews', ar: 'آراء العملاء' },
  { href: '#contact', en: 'Contact', ar: 'تواصل معنا' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hydrate = useCartStore((s) => s.hydrate);
  const hydrated = useCartStore((s) => s.hydrated);
  const totalQty = useCartStore((s) => s.cart.reduce((sum, i) => sum + i.qty, 0));
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const lang = useCartStore((s) => s.lang);
  const toggleLang = useCartStore((s) => s.toggleLang);
  const candlelightMode = useCartStore((s) => s.candlelightMode);
  const toggleCandlelight = useCartStore((s) => s.toggleCandlelight);

  // Hydrate persisted state once on client
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Sync HTML lang, dir, and candlelight theme attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    if (candlelightMode) {
      document.documentElement.setAttribute('data-theme', 'candlelight');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [candlelightMode]);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const closeMobile = () => setMobileOpen(false);
  const isAr = lang === 'ar';

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
        bg-paper/90 backdrop-blur-md border-b border-border
        ${scrolled ? 'shadow-md' : ''}`}
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-6xl px-4 h-[72px] flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          href="#home"
          className="flex items-center gap-2 text-rust no-underline hover:opacity-85 transition-opacity shrink-0"
          aria-label="Lamalight — Home"
        >
          <Image
            src="/lamalight-logo-transparent.png"
            alt="Lamalight"
            width={88}
            height={88}
            className="h-[44px] w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="px-3 py-2 text-xs font-medium text-bronze hover:text-rust no-underline
                           tracking-[0.08em] uppercase transition-colors"
              >
                {isAr ? link.ar : link.en}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls: Candlelight Ambiance + EN/AR + Cart + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Candlelight Evening Toggle */}
          <button
            onClick={toggleCandlelight}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium
                        cursor-pointer transition-all
                        ${
                          candlelightMode
                            ? 'border-gold bg-gold/20 text-gold shadow-[0_0_16px_rgba(240,178,67,0.35)]'
                            : 'border-border bg-paper-mid text-bronze hover:border-rust hover:text-rust'
                        }`}
            aria-label={isAr ? 'تبديل إضاءة الشموع' : 'Toggle Candlelight Evening mode'}
            title={isAr ? 'وضع إضاءة الشموع المسائية' : 'Candlelight Evening Mode'}
          >
            <span aria-hidden="true" className="text-sm leading-none">
              {candlelightMode ? '🕯️' : '☀️'}
            </span>
            <span className="hidden sm:inline">
              {candlelightMode
                ? isAr ? 'مسائي' : 'Evening'
                : isAr ? 'نهاري' : 'Atelier'}
            </span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="px-2.5 py-1.5 rounded-full border border-border bg-paper-mid text-rust text-xs
                       font-semibold cursor-pointer hover:border-rust transition-colors"
            aria-label="Switch language"
          >
            {isAr ? 'EN' : 'عربي'}
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-rust hover:text-gold transition-colors bg-transparent border-0 cursor-pointer"
            aria-label={`Open cart — ${hydrated ? totalQty : 0} items`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            {hydrated && totalQty > 0 && (
              <span className="absolute -top-0.5 -end-0.5 bg-gold text-[#4A220A] text-[10px] font-bold
                               w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none">
                {totalQty}
              </span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 bg-transparent border-0 cursor-pointer text-rust"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-paper border-t border-border px-4 pb-4">
          <ul className="flex flex-col gap-1 list-none m-0 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 px-2 text-sm font-medium text-bronze hover:text-rust no-underline
                             tracking-[0.06em] uppercase transition-colors"
                  onClick={closeMobile}
                >
                  {isAr ? link.ar : link.en}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
