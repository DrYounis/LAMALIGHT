# Lamalight — Handcrafted Soy Wax Candles & Candle Academy

A bilingual (**English & Arabic / RTL**) e-commerce storefront and interactive **Home Candle-Making Academy** for **Lamalight**, a handcrafted small-batch soy wax candle brand from Hail, Saudi Arabia.

## Features & Requirements

### 1. Storefront & Interactive Candle Experience
- **Bilingual EN / AR with RTL Support:** Instant language toggle updating document direction (`ltr` / `rtl`), typography (Playfair Display, Parisienne, Inter, and Cairo/Amiri for Arabic), currency formatting, and all product/lesson copy.
- **Candlelight Ambiance Mode:** Toggle between *Sunlit Atelier* (warm cream paper) and *Candlelight Evening* (deep espresso-amber night mode with interactive glowing flame ambiance).
- **Rich Product Showcase:** 5 handcrafted candles with real product photography, interactive scent-note pyramids (Top / Heart / Base notes), burn-time indicators, weight, category filters, and a quick-view modal.
- **Saudi 15% VAT Compliance:** All prices are VAT-inclusive (`15% Saudi VAT`) with transparent subtotal + VAT breakdown via `lib/vat.ts` across the cart drawer, checkout modal, and Apple Pay line items.
- **Cart & Checkout Flow:** SSR-safe Zustand store persisted to `localStorage`, slide-in cart drawer, validated checkout modal wired to `POST /api/checkout`, and Apple Pay scaffolding ready for Moyasar, Tap Payments, or HyperPay.

### 2. Candle Academy — 10 Home Candle-Making Lessons
- **10 Structured Subjects:** From wax selection and the `0.86` weight formula to wick sizing, fragrance loads (`6%–10%`), golden temperatures (`85°C` mix / `57°C` pour), curing, troubleshooting (frosting, sinkholes, tunneling), and safe floral bouquet candles.
- **Custom Motion-Graphics Videos:** Every lesson includes a custom 1080×1920 (or 1280×720) frame-by-frame motion-graphics MP4 video rendered via Python Pillow + FFmpeg (`video-pipeline/animate.py`), animating the exact physics and numbers behind each concept.
- **Curated External Photo & Video Guides:** Each lesson links to trusted candle-making tutorials (CandleScience, Bramble Berry, National Candle Association, etc.) for further visual reference.

## Project Structure

```text
app/
  layout.tsx            # Fonts (EN + AR), metadata, root shell
  page.tsx              # Storefront + Candle Academy page
  globals.css           # Brand tokens, candlelight theme, animations
  api/checkout/route.ts # Order validation & Saudi gateway placeholder
components/
  Navbar.tsx            # Sticky nav, EN/AR toggle, Candlelight toggle, cart
  Hero.tsx              # Interactive flame ambiance & luxury hero
  ProductGrid.tsx       # Filterable collection with scent-note quick view
  ProductCard.tsx       # Tactile candle card with burn time & quick-view
  CandleAcademy.tsx     # 10-subject learning hub + motion-graphics player
  About.tsx             # Brand story & craft pillars (with working reveal)
  Reviews.tsx           # Customer testimonials (with working reveal)
  CartDrawer.tsx        # Slide-in cart with SAR + 15% VAT breakdown
  CheckoutModal.tsx     # Validated checkout + fixed Apple Pay math
  Footer.tsx            # Contact, Hail SA origin, socials
lib/
  products.ts           # Bilingual candle catalog & reviews
  lessons.ts            # 10 bilingual home candle-making lessons
  store.ts              # SSR-safe Zustand store (cart, lang, ambiance)
  vat.ts                # 15% Saudi VAT extraction & SAR formatter
video-pipeline/
  animate.py            # Frame-by-frame motion graphics → FFmpeg renderer
  lessons_script.json   # Story beats, timing, & visual specs for 10 videos
public/
  images/               # Real Lamalight product photography
  videos/               # Rendered MP4 motion-graphics lessons & posters
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Re-rendering the 10 Motion-Graphics Videos

```bash
python3 video-pipeline/animate.py
```

Requires Python 3 with `Pillow`, `arabic-reshaper`, `python-bidi`, and `ffmpeg`.
