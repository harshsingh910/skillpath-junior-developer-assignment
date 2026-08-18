import React from 'react';

interface HeroProps {
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const handleScrollToCourses = () => {
    if (onExploreClick) {
      onExploreClick();
      return;
    }
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-container">
        <div className="hero-badge">
          <span className="badge-dot" />
          <span>Live Cohorts &amp; On-Demand Systems</span>
        </div>

        <h1 id="hero-heading" className="hero-title">
          Master practical skills with real-world execution.
        </h1>

        <p className="hero-subtitle">
          Zero-fluff, hands-on learning paths built for modern creators, engineers, and independent builders.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="hero-cta-btn"
            onClick={handleScrollToCourses}
            aria-label="Scroll to available courses"
          >
            Explore Courses
            <svg className="cta-arrow" viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true">
              <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="hero-highlights">
          <div className="highlight-item">
            <span className="highlight-val">100%</span>
            <span className="highlight-label">Real Projects</span>
          </div>
          <div className="highlight-divider" aria-hidden="true" />
          <div className="highlight-item">
            <span className="highlight-val">Direct</span>
            <span className="highlight-label">Industry Mentorship</span>
          </div>
          <div className="highlight-divider" aria-hidden="true" />
          <div className="highlight-item">
            <span className="highlight-val">Flexible</span>
            <span className="highlight-label">Money-back Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};
