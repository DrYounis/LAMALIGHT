/* ================================================================
   VAT Utilities — Saudi 15% VAT (VAT-inclusive pricing)
   ================================================================ */

export type Lang = 'en' | 'ar';

/**
 * Extract VAT and subtotal from a VAT-inclusive price.
 * Saudi VAT = 15%.
 *   VAT = priceInclusive × (15 / 115)
 *   Subtotal (excl. VAT) = priceInclusive × (100 / 115)
 */
export function extractVAT(priceInclusive: number): { subtotal: number; vat: number } {
  const vat = (priceInclusive * 15) / 115;
  const subtotal = priceInclusive - vat;
  return { subtotal, vat };
}

/**
 * Format a number as Saudi Riyal.
 * Example (en): formatSAR(85.5, 'en') → "85.50 SAR"
 * Example (ar): formatSAR(85.5, 'ar') → "85.50 ر.س"
 */
export function formatSAR(amount: number, lang: Lang = 'en'): string {
  const formatted = amount.toFixed(2);
  return lang === 'ar' ? `${formatted} ر.س` : `${formatted} SAR`;
}
