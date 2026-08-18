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

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

export interface CoursesProps {
  accentColor?: string;
  cardBorderRadius?: number;
}
