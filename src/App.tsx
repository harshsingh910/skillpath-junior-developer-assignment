import React, { useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillpathCourses } from './components/SkillpathCourses';
import { Footer } from './components/Footer';
import './styles/skillpath.css';

export const App: React.FC = () => {
  const handleScrollToCourses = useCallback(() => {
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="app-layout">
      <Navbar
        onScrollToCourses={handleScrollToCourses}
        onScrollToTop={handleScrollToTop}
      />
      <main id="main-content">
        <Hero onExploreClick={handleScrollToCourses} />
        {/* Main Framer Code Component */}
        <SkillpathCourses
          accentColor="#4f46e5"
          cardBorderRadius={12}
        />
      </main>
      <Footer />
    </div>
  );
};

export default App;
