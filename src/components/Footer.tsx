import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToCourses = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="brand-logo">Skillpath</span>
          <p className="brand-tagline">Real skills for independent modern builders.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#courses" className="footer-link" onClick={handleScrollToCourses}>Courses</a>
          <a href="#privacy" className="footer-link" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
          <a href="#terms" className="footer-link" onClick={(e) => e.preventDefault()}>Terms of Service</a>
        </nav>

        <div className="footer-copyright">
          <p>&copy; {currentYear} Skillpath Learning Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
