import React, { useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Internships from './components/Internships';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_ITEMS } from './data/portfolioData';
import { downloadResumePdf } from './utils/generateResume';

function App() {
  const [mode, setMode] = useState('dark');
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);
      if (window.scrollY < 160) {
        setActiveSection('hero');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleToggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleDownloadResume = async () => {
    await downloadResumePdf();
    setToastMessage('Downloaded Swathi_R_Resume.pdf');
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  return (
    <div
      className={`main-container ${
        mode === 'dark' ? 'dark-mode' : 'light-mode'
      }`}
    >
      <Navbar
        mode={mode}
        onToggleMode={handleToggleMode}
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
      />

      <main>
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Internships />
        <Projects />
        <Education />
        <Contact onDownloadResume={handleDownloadResume} />
      </main>

      <Footer onDownloadResume={handleDownloadResume} />

      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="#34d399" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
