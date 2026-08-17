export interface Course {
  courseName: string;
  courseCode: string;
  description: string;
  mainCategory: string;
  shortCourse: string;
  courseType: string;
  pricePaise: number;
  priceUsdCents: number;
  mangoId: string;
  refundable: boolean;
}

export type CountryCode = 'IN' | 'US';

export interface CountryResponse {
  country_code: CountryCode;
  detail?: string;
}

export type ApiStatus = 'idle' | 'loading' | 'success' | 'error';

export interface ThemeConfig {
  accentColor: string;
  cardBorderRadius: number; // in pixels (e.g. 8, 12, 16, 24)
}
