import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import CandleAcademy from '@/components/CandleAcademy';
import About from '@/components/About';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import CheckoutModal from '@/components/CheckoutModal';

/* ================================================================
   Home Page — Storefront + 10-Lesson Candle Academy
   ================================================================ */

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <CandleAcademy />
        <About />
        <Reviews />
      </main>
      <Footer />
      <CartDrawer />
      <CheckoutModal />
    </>
  );
}
