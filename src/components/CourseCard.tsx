import React from 'react';
import { CountryCode, Course } from '../types/course';
import { formatPrice } from '../utils/currency';

interface CourseCardProps {
  course: Course;
  countryCode: CountryCode | null;
  countryLoading: boolean;
  countryError: boolean;
  onRetryCountry: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  countryCode,
  countryLoading,
  countryError,
  onRetryCountry
}) => {
  const formattedPrice = formatPrice(course, countryCode);

  return (
    <article className="course-card" aria-labelledby={`course-title-${course.mangoId}`}>
      <div className="card-top">
        <div className="category-wrapper">
          <span className="category-pill">{course.mainCategory}</span>
          {course.courseType && <span className="course-type-pill">{course.courseType}</span>}
        </div>

        {/* Refundable badge: ONLY shown when refundable === true */}
        {course.refundable && (
          <span className="refundable-badge" title="Eligible for full refund within policy window">
            <svg className="badge-check-icon" viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
            Refundable
          </span>
        )}
      </div>

      <div className="card-content">
        <h3 id={`course-title-${course.mangoId}`} className="course-title">
          {course.courseName}
        </h3>

        <p className="course-desc" title={course.description}>
          {course.description}
        </p>
      </div>

      <div className="card-bottom">
        <div className="price-container">
          {/* Successful Country Detection & Price Format */}
          {formattedPrice && (
            <>
              <span className="price-label">Price</span>
              <span className="price-value">{formattedPrice}</span>
            </>
          )}

          {/* Country is still loading */}
          {countryLoading && !formattedPrice && (
            <>
              <span className="price-label">Calculating price...</span>
              <div className="price-mini-skeleton" aria-hidden="true" />
            </>
          )}

          {/* Country Detection Failed: Do NOT guess INR or USD. Show graceful state + Retry */}
          {countryError && !formattedPrice && !countryLoading && (
            <div className="price-error-box">
              <span className="price-unavailable-text">Price unavailable</span>
              <button
                type="button"
                className="price-retry-btn"
                onClick={onRetryCountry}
                title="Retry currency detection"
                aria-label="Retry detecting currency for this course"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" width="12" height="12" aria-hidden="true">
                  <path fillRule="evenodd" d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H4.5a.75.75 0 00-.75.75v3.732a.75.75 0 001.5 0v-2.001l.36.359a7 7 0 0011.702-3.14.75.75 0 00-1.5-.326zM4.688 8.576a5.5 5.5 0 019.201-2.466l.312.311H11.77a.75.75 0 000 1.5h3.732a.75.75 0 00.75-.75V3.439a.75.75 0 00-1.5 0v2.001l-.36-.359A7 7 0 002.69 8.22a.75.75 0 001.5.356z" clipRule="evenodd" />
                </svg>
                Retry
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
