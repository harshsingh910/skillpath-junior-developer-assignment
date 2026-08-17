import { Injectable } from '@angular/core';
import { CountryCode, CountryResponse, Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private readonly baseUrl = 'https://syncsphere-hiv6.onrender.com';

  /**
   * Fetches the dynamic list of courses using the native Fetch API.
   * Endpoints intentionally return 404/500 intermittently.
   */
  async getCourses(): Promise<Course[]> {
    const url = `${this.baseUrl}/assignment/course-data`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to load courses (HTTP ${response.status}: ${response.statusText || 'Server Error'})`);
      }

      const rawData = await response.json();

      // Ensure data is an array
      if (!Array.isArray(rawData)) {
        throw new Error('Invalid course data received: expected an array.');
      }

      // Validate required fields on each course item
      const validatedCourses: Course[] = rawData.map((item: any, index: number) => {
        if (!item || typeof item !== 'object') {
          throw new Error(`Course item at index ${index} is invalid.`);
        }
        return {
          courseName: String(item.courseName || 'Untitled Course'),
          courseCode: String(item.courseCode || `course-${index}`),
          description: String(item.description || 'No description available.'),
          mainCategory: String(item.mainCategory || 'General'),
          shortCourse: String(item.shortCourse || 'Course'),
          courseType: String(item.courseType || 'Standard'),
          pricePaise: typeof item.pricePaise === 'number' ? item.pricePaise : 0,
          priceUsdCents: typeof item.priceUsdCents === 'number' ? item.priceUsdCents : 0,
          mangoId: String(item.mangoId || `id-${index}`),
          refundable: Boolean(item.refundable)
        };
      });

      return validatedCourses;
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw err;
      }
      throw new Error('An unexpected network error occurred while fetching courses.');
    }
  }

  /**
   * Fetches the user's localized country code ('IN' or 'US') using the native Fetch API.
   */
  async getCountryCode(): Promise<CountryCode> {
    const url = `${this.baseUrl}/assignment/country-code`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to detect location (HTTP ${response.status}: ${response.statusText || 'Server Error'})`);
      }

      const data: CountryResponse = await response.json();

      if (data && (data.country_code === 'IN' || data.country_code === 'US')) {
        return data.country_code;
      }

      throw new Error(`Unexpected country code received: "${data?.country_code}"`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw err;
      }
      throw new Error('An unexpected network error occurred while detecting country code.');
    }
  }
}
