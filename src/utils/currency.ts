import { CountryCode, Course } from '../types/course';

/**
 * Formats course price based on detected country code:
 * - 'IN': pricePaise / 100 -> INR (e.g. 199900 paise = ₹1,999.00)
 * - 'US': priceUsdCents / 100 -> USD (e.g. 3999 cents = $39.99)
 * - null: returns null if country is not resolved.
 */
export function formatPrice(course: Course, countryCode: CountryCode | null): string | null {
  if (!countryCode) {
    return null;
  }

  if (countryCode === 'IN') {
    const rupees = course.pricePaise / 100;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(rupees);
  }

  if (countryCode === 'US') {
    const dollars = course.priceUsdCents / 100;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(dollars);
  }

  return null;
}

/**
 * Returns numeric value in major currency units for accurate mathematical sorting.
 */
export function getNumericPrice(course: Course, countryCode: CountryCode | null): number {
  if (countryCode === 'IN') {
    return course.pricePaise / 100;
  }
  return course.priceUsdCents / 100;
}
