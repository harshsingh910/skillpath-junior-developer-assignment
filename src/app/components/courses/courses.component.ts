import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiStatus, CountryCode, Course, ThemeConfig } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { CurrencyService } from '../../services/currency.service';
import { CourseCardComponent } from './course-card/course-card.component';
import { LoadingSkeletonComponent } from './loading-skeleton/loading-skeleton.component';

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CourseCardComponent,
    LoadingSkeletonComponent
  ],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  @Input() themeConfig: ThemeConfig = {
    accentColor: '#4f46e5',
    cardBorderRadius: 12
  };
  @Output() themeChange = new EventEmitter<ThemeConfig>();

  // State Management
  courseStatus: ApiStatus = 'idle';
  countryStatus: ApiStatus = 'idle';
  courses: Course[] = [];
  countryCode: CountryCode | null = null;

  // Errors
  courseError: string | null = null;
  countryError: string | null = null;

  // Interactive Enhancements (Search & Sort)
  searchTerm: string = '';
  selectedCategory: string = 'all';
  sortBy: SortOption = 'default';

  // Available Theme Customization Options (Property Controls)
  colorPresets: { label: string; value: string }[] = [
    { label: 'Indigo', value: '#4f46e5' },
    { label: 'Emerald', value: '#059669' },
    { label: 'Violet', value: '#7c3aed' },
    { label: 'Amber', value: '#d97706' },
    { label: 'Cyan', value: '#0891b2' }
  ];

  radiusOptions: number[] = [4, 8, 12, 16, 24];

  constructor(
    private courseService: CourseService,
    private currencyService: CurrencyService
  ) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

  /**
   * Loads both courses and country code independently in parallel.
   */
  loadInitialData(): void {
    this.fetchCourses();
    this.fetchCountryCode();
  }

  /**
   * Fetches courses from the live API using native fetch.
   */
  async fetchCourses(): Promise<void> {
    this.courseStatus = 'loading';
    this.courseError = null;

    try {
      const data = await this.courseService.getCourses();
      this.courses = data;
      this.courseStatus = 'success';
    } catch (err: any) {
      this.courseStatus = 'error';
      this.courseError = err?.message || 'Failed to load courses. Please try again.';
    }
  }

  /**
   * Fetches country code independently to determine localized pricing.
   */
  async fetchCountryCode(): Promise<void> {
    this.countryStatus = 'loading';
    this.countryError = null;

    try {
      const code = await this.courseService.getCountryCode();
      this.countryCode = code;
      this.countryStatus = 'success';
    } catch (err: any) {
      this.countryStatus = 'error';
      this.countryError = err?.message || 'Failed to detect location for pricing.';
    }
  }

  /**
   * Retries fetching all data.
   */
  retryAll(): void {
    if (this.courseStatus === 'error') {
      this.fetchCourses();
    }
    if (this.countryStatus === 'error') {
      this.fetchCountryCode();
    }
  }

  /**
   * Retries country request only (used when courses loaded but country failed).
   */
  retryCountryOnly(): void {
    this.fetchCountryCode();
  }

  /**
   * Retries courses request only.
   */
  retryCoursesOnly(): void {
    this.fetchCourses();
  }

  // Filtered and Sorted Course List
  get filteredCourses(): Course[] {
    let list = [...this.courses];

    // Filter by search keyword
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter(
        c =>
          c.courseName.toLowerCase().includes(term) ||
          c.description.toLowerCase().includes(term) ||
          c.mainCategory.toLowerCase().includes(term)
      );
    }

    // Filter by category
    if (this.selectedCategory !== 'all') {
      list = list.filter(c => c.mainCategory === this.selectedCategory);
    }

    // Sort
    if (this.sortBy === 'price-asc') {
      list.sort((a, b) => 
        this.currencyService.getNumericPrice(a, this.countryCode) - 
        this.currencyService.getNumericPrice(b, this.countryCode)
      );
    } else if (this.sortBy === 'price-desc') {
      list.sort((a, b) => 
        this.currencyService.getNumericPrice(b, this.countryCode) - 
        this.currencyService.getNumericPrice(a, this.countryCode)
      );
    } else if (this.sortBy === 'name-asc') {
      list.sort((a, b) => a.courseName.localeCompare(b.courseName));
    }

    return list;
  }

  get categories(): string[] {
    const cats = new Set(this.courses.map(c => c.mainCategory));
    return Array.from(cats);
  }

  trackByMangoId(index: number, course: Course): string {
    return course.mangoId || course.courseCode || String(index);
  }

  // Property Controls updates
  setAccentColor(color: string): void {
    this.themeConfig.accentColor = color;
    this.themeChange.emit(this.themeConfig);
  }

  setCardRadius(radius: number): void {
    this.themeConfig.cardBorderRadius = radius;
    this.themeChange.emit(this.themeConfig);
  }
}
