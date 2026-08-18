import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ApiStatus, CountryCode, Course, CoursesProps, SortOption } from '../types/course';
import { getCourses, getCountryCode } from '../services/courseApi';
import { getNumericPrice } from '../utils/currency';
import { CourseCard } from './CourseCard';
import { LoadingSkeleton } from './LoadingSkeleton';

export const SkillpathCourses: React.FC<CoursesProps> = ({
  accentColor = '#4f46e5',
  cardBorderRadius = 12
}) => {
  // State management
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseStatus, setCourseStatus] = useState<ApiStatus>('idle');
  const [courseError, setCourseError] = useState<string | null>(null);

  const [countryCode, setCountryCode] = useState<CountryCode | null>(null);
  const [countryStatus, setCountryStatus] = useState<ApiStatus>('idle');

  // Client-side enhancements
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Fetch courses via native Fetch API
  const fetchCoursesData = useCallback(async () => {
    setCourseStatus('loading');
    setCourseError(null);

    try {
      const data = await getCourses();
      setCourses(data);
      setCourseStatus('success');
    } catch (err: any) {
      setCourseStatus('error');
      setCourseError(err?.message || 'Failed to load courses. Please retry.');
    }
  }, []);

  // Fetch country code via native Fetch API
  const fetchCountryData = useCallback(async () => {
    setCountryStatus('loading');

    try {
      const code = await getCountryCode();
      setCountryCode(code);
      setCountryStatus('success');
    } catch {
      setCountryStatus('error');
    }
  }, []);

  // Load both independently on mount
  useEffect(() => {
    fetchCoursesData();
    fetchCountryData();
  }, [fetchCoursesData, fetchCountryData]);

  // Retry handlers
  const handleRetryAll = () => {
    if (courseStatus === 'error') {
      fetchCoursesData();
    }
    if (countryStatus === 'error') {
      fetchCountryData();
    }
  };

  const handleRetryCountryOnly = () => {
    fetchCountryData();
  };

  // Categories extracted dynamically from live course data
  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.mainCategory));
    return Array.from(set);
  }, [courses]);

  // Filtered and sorted courses list
  const filteredCourses = useMemo(() => {
    let list = [...courses];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.courseName.toLowerCase().includes(term) ||
          c.description.toLowerCase().includes(term) ||
          c.mainCategory.toLowerCase().includes(term)
      );
    }

    if (selectedCategory !== 'all') {
      list = list.filter((c) => c.mainCategory === selectedCategory);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => getNumericPrice(a, countryCode) - getNumericPrice(b, countryCode));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => getNumericPrice(b, countryCode) - getNumericPrice(a, countryCode));
    } else if (sortBy === 'name-asc') {
      list.sort((a, b) => a.courseName.localeCompare(b.courseName));
    }

    return list;
  }, [courses, searchTerm, selectedCategory, sortBy, countryCode]);

  // Dynamic CSS variables derived from Framer property controls
  const dynamicStyles = useMemo(() => {
    const hex = accentColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16) || 79;
    const g = parseInt(hex.substring(2, 4), 16) || 70;
    const b = parseInt(hex.substring(4, 6), 16) || 229;

    return {
      '--accent-color': accentColor,
      '--card-border-radius': `${cardBorderRadius}px`,
      '--accent-light': `rgba(${r}, ${g}, ${b}, 0.08)`,
      '--accent-shadow': `rgba(${r}, ${g}, ${b}, 0.35)`
    } as React.CSSProperties;
  }, [accentColor, cardBorderRadius]);

  return (
    <section id="courses" className="courses-section" style={dynamicStyles} aria-labelledby="courses-heading">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-intro">
          <div className="section-title-wrap">
            <h2 id="courses-heading" className="section-title">Explore Cohorts &amp; Courses</h2>
            <p className="section-desc">
              High-leverage programs taught through hands-on projects and direct feedback.
            </p>
          </div>

          {/* Live Status Indicator */}
          {courseStatus === 'success' && (
            <div className="api-meta-badge">
              <span className="status-indicator-dot" />
              <span className="api-meta-text">
                {courses.length} courses loaded &bull;{' '}
                {countryStatus === 'success' && (
                  <span>Pricing: <strong>{countryCode}</strong></span>
                )}
                {countryStatus === 'error' && (
                  <span className="text-amber">Location unavailable</span>
                )}
                {countryStatus === 'loading' && (
                  <span>Detecting location...</span>
                )}
              </span>
            </div>
          )}
        </div>

        {/* Filter & Search Toolbar */}
        {courseStatus === 'success' && courses.length > 0 && (
          <div className="filter-toolbar">
            <div className="search-box">
              <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Search by course name or topic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search courses by keyword"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search query"
                >
                  &times;
                </button>
              )}
            </div>

            <div className="filter-dropdowns">
              <div className="select-wrapper">
                <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                <select
                  id="category-filter"
                  className="filter-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories ({courses.length})</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="select-wrapper">
                <label htmlFor="sort-select" className="sr-only">Sort courses</label>
                <select
                  id="sort-select"
                  className="filter-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                >
                  <option value="default">Sort: Default</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Partial Failure Alert: Courses Succeeded, but Country Code Failed */}
        {courseStatus === 'success' && countryStatus === 'error' && (
          <div className="partial-alert" role="alert">
            <div className="alert-icon-wrap" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20">
                <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="alert-body">
              <p className="alert-title">Location detection service is currently experiencing high load.</p>
              <p className="alert-text">Course details are shown, but exact local prices are temporarily uncalculated.</p>
            </div>
            <button
              type="button"
              className="alert-retry-btn"
              onClick={handleRetryCountryOnly}
              aria-label="Retry detecting currency"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true">
                <path fillRule="evenodd" d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H4.5a.75.75 0 00-.75.75v3.732a.75.75 0 001.5 0v-2.001l.36.359a7 7 0 0011.702-3.14.75.75 0 00-1.5-.326zM4.688 8.576a5.5 5.5 0 019.201-2.466l.312.311H11.77a.75.75 0 000 1.5h3.732a.75.75 0 00.75-.75V3.439a.75.75 0 00-1.5 0v2.001l-.36-.359A7 7 0 002.69 8.22a.75.75 0 001.5.356z" clipRule="evenodd" />
              </svg>
              Retry Location
            </button>
          </div>
        )}

        {/* 1. LOADING STATE: Shimmer Skeleton Cards */}
        {courseStatus === 'loading' && <LoadingSkeleton count={6} />}

        {/* 2. COURSE ERROR STATE: Graceful Error Screen with Retry */}
        {courseStatus === 'error' && (
          <div className="error-state-card" role="alert" aria-live="assertive">
            <div className="error-icon-wrapper" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="36" height="36">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h3 className="error-heading">Unable to load courses</h3>
            <p className="error-message">
              {courseError || 'The course service returned a temporary error. This API intentionally tests failure resilience.'}
            </p>
            <div className="error-actions">
              <button
                type="button"
                className="primary-retry-btn"
                onClick={handleRetryAll}
                aria-label="Retry loading courses from server"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
                  <path fillRule="evenodd" d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H4.5a.75.75 0 00-.75.75v3.732a.75.75 0 001.5 0v-2.001l.36.359a7 7 0 0011.702-3.14.75.75 0 00-1.5-.326zM4.688 8.576a5.5 5.5 0 019.201-2.466l.312.311H11.77a.75.75 0 000 1.5h3.732a.75.75 0 00.75-.75V3.439a.75.75 0 00-1.5 0v2.001l-.36-.359A7 7 0 002.69 8.22a.75.75 0 001.5.356z" clipRule="evenodd" />
                </svg>
                Retry Loading Courses
              </button>
            </div>
          </div>
        )}

        {/* 3. ZERO RESULTS / EMPTY STATE */}
        {courseStatus === 'success' && filteredCourses.length === 0 && (
          <div className="empty-state-card" role="status">
            <div className="empty-icon-wrapper" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="36" height="36">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <h3 className="empty-heading">No courses match your criteria</h3>
            <p className="empty-text">
              {searchTerm || selectedCategory !== 'all'
                ? 'Try clearing your search query or selecting a different category.'
                : 'No courses available right now. Please check back later.'}
            </p>
            {(searchTerm || selectedCategory !== 'all') && (
              <button
                type="button"
                className="empty-reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* 4. WORKING COURSE GRID: Responsive 3-2-1 layout for variable courses (5-10) */}
        {courseStatus === 'success' && filteredCourses.length > 0 && (
          <div className="courses-grid" aria-label="Course list">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.mangoId || course.courseCode}
                course={course}
                countryCode={countryCode}
                countryLoading={countryStatus === 'loading'}
                countryError={countryStatus === 'error'}
                onRetryCountry={handleRetryCountryOnly}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// Official Framer Property Controls definition
// In Framer Canvas, this attaches to addPropertyControls(SkillpathCourses, { ... })
export const framerPropertyControls = {
  accentColor: {
    type: 'color',
    title: 'Accent Color',
    defaultValue: '#4f46e5'
  },
  cardBorderRadius: {
    type: 'number',
    title: 'Card Radius',
    defaultValue: 12,
    min: 0,
    max: 32,
    step: 2,
    unit: 'px'
  }
};

// Check if Framer runtime environment is present on global scope
if (typeof (globalThis as any).addPropertyControls === 'function') {
  (globalThis as any).addPropertyControls(SkillpathCourses, framerPropertyControls);
}

export default SkillpathCourses;
