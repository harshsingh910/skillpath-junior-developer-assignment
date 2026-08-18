import { CountryCode, CountryResponse, Course } from '../types/course';

const BASE_URL = 'https://syncsphere-hiv6.onrender.com';
const REQUEST_TIMEOUT_MS = 10000;

/**
 * Executes a GET request with an AbortController timeout.
 */
async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      },
      signal: controller.signal
    });
    return response;
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Request timed out. The server took too long to respond.');
    }
    throw new Error('Network error. Please check your internet connection.');
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Fetches dynamic list of courses (5 to 10 items) via native Fetch API.
 * The API intentionally fails (~1 in 3 calls) with 404/500 to test failure handling.
 */
export async function getCourses(): Promise<Course[]> {
  const url = `${BASE_URL}/assignment/course-data`;
  const response = await fetchWithTimeout(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Course directory not found (HTTP 404). Please retry.');
    }
    if (response.status >= 500) {
      throw new Error(`Server temporarily unavailable (HTTP ${response.status}). Please retry.`);
    }
    throw new Error(`Failed to load courses (HTTP ${response.status}: ${response.statusText || 'Error'})`);
  }

  let rawData: unknown;
  try {
    rawData = await response.json();
  } catch {
    throw new Error('Malformed course data received from server.');
  }

  if (!Array.isArray(rawData)) {
    throw new Error('Invalid course response format: expected an array of courses.');
  }

  return rawData.map((item: any, index: number): Course => {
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
}

/**
 * Fetches user's country code ('IN' or 'US') via native Fetch API.
 */
export async function getCountryCode(): Promise<CountryCode> {
  const url = `${BASE_URL}/assignment/country-code`;
  const response = await fetchWithTimeout(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Location detection service not found (HTTP 404).');
    }
    if (response.status >= 500) {
      throw new Error(`Location detection server error (HTTP ${response.status}).`);
    }
    throw new Error(`Failed to detect location (HTTP ${response.status}).`);
  }

  let data: CountryResponse;
  try {
    data = await response.json();
  } catch {
    throw new Error('Malformed country response received.');
  }

  if (data && (data.country_code === 'IN' || data.country_code === 'US')) {
    return data.country_code;
  }

  throw new Error(`Unsupported country code received: "${data?.country_code}"`);
}
