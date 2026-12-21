import type { Metadata } from 'next';
import { Parisienne, Playfair_Display, Inter, Cairo, Amiri } from 'next/font/google';
import './globals.css';

/* ================================================================
   Fonts — EN (Parisienne, Playfair Display, Inter) + AR (Amiri, Cairo)
   ================================================================ */
const parisienne = Parisienne({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['arabic'],
  variable: '--font-ar-heading',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-ar-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://lamalight.vercel.app'),
  title: 'Lamalight — Handcrafted Soy Wax Candles & Candle Academy',
  description:
    'Hand-poured soy wax candles crafted in Hail, Saudi Arabia, plus 10 home candle-making lessons with custom motion-graphics videos. شحن لجميع مناطق السعودية.',
  openGraph: {
    title: 'Lamalight — Handcrafted Aromatic Blends',
    description:
      'Hand-poured soy wax candles & interactive 10-lesson home candle-making academy.',
    images: ['/lamalight-logo-transparent.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${parisienne.variable} ${playfairDisplay.variable} ${inter.variable} ${amiri.variable} ${cairo.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-paper text-bronze font-sans transition-colors duration-500">
        {children}
      </body>
    </html>
  );
}
