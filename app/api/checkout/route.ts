import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/products';
import { extractVAT } from '@/lib/vat';

/* ================================================================
   POST /api/checkout — validates order & calculates Saudi 15% VAT
   Ready for Moyasar, Tap Payments, or HyperPay integration
   ================================================================ */

interface CheckoutItem {
  productId: number;
  qty: number;
}

interface CheckoutBody {
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  cart?: CheckoutItem[];
  applePayToken?: object;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutBody;
    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const phone = body.phone?.trim() ?? '';
    const cart = Array.isArray(body.cart) ? body.cart : [];

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Please complete your name, email, and phone number.' },
        { status: 400 }
      );
    }

    if (cart.length === 0) {
      return NextResponse.json(
        { error: 'Your cart is empty.' },
        { status: 400 }
      );
    }

    let totalInclVAT = 0;
    for (const item of cart) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product || !Number.isInteger(item.qty) || item.qty < 1) {
        return NextResponse.json(
          { error: 'Invalid item in cart.' },
          { status: 400 }
        );
      }
      totalInclVAT += product.price * item.qty;
    }

    const { subtotal, vat } = extractVAT(totalInclVAT);
    const orderRef = `LL-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        status: 'confirmed_demo',
        orderRef,
        currency: 'SAR',
        subtotal: Number(subtotal.toFixed(2)),
        vat: Number(vat.toFixed(2)),
        total: Number(totalInclVAT.toFixed(2)),
        message: 'Order received (demo mode — connect Moyasar / Tap / HyperPay for live charges).',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
