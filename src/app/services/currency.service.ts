import { Injectable } from '@angular/core';
import { CountryCode, Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  /**
   * Formats course price accurately based on detected country code.
   * - 'IN': Converts pricePaise to Rupees (paise / 100) -> e.g. 199900 paise = ₹1,999.00
   * - 'US': Converts priceUsdCents to Dollars (cents / 100) -> e.g. 3999 cents = $39.99
   * - null: Returns null when country code is not yet resolved.
   */
  formatPrice(course: Course, countryCode: CountryCode | null): string | null {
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
   * Returns numeric price in major currency units (for price sorting).
   */
  getNumericPrice(course: Course, countryCode: CountryCode | null): number {
    if (countryCode === 'IN') {
      return course.pricePaise / 100;
    }
    // Default or US
    return course.priceUsdCents / 100;
  }
}
