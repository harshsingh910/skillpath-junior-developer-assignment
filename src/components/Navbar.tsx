import React from 'react';

interface NavbarProps {
  onScrollToCourses: () => void;
  onScrollToTop: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onScrollToCourses, onScrollToTop }) => {
  return (
    <header className="top-nav" role="banner">
      <div className="nav-container">
        <button
          type="button"
          className="brand-logo"
          onClick={onScrollToTop}
          aria-label="Skillpath home - Back to top"
        >
          <span className="logo-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </span>
          <span className="logo-text">Skillpath</span>
        </button>

        <nav className="nav-links" aria-label="Main Navigation">
          <button type="button" className="nav-link" onClick={onScrollToCourses}>
            Courses
          </button>
          <button
            type="button"
            className="nav-cta-btn"
            onClick={onScrollToCourses}
            aria-label="Browse all cohorts"
          >
            Browse Cohorts
          </button>
        </nav>
      </div>
    </header>
  );
};
