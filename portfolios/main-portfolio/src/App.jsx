import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { applySeo } from './seo';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

// Components
import { SpotlightTracker } from './components/SpotlightTracker';
import { useScrollProgress } from './hooks/useScrollProgress';
import MacDock from './components/MacDock';
import Footer from './components/Footer';
import BackToHome from './components/BackToHome';
import BuyMeCoffee from './components/BuyMeCoffee';
import CommandPalette from './components/CommandPalette';
import ErrorBoundary from './components/ErrorBoundary';
import MatrixRain from './components/MatrixRain';
import DynamicIsland from './components/DynamicIsland';

// Styles
import './index.css';
import './components/PageTransition.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    applySeo(pathname);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const columns = 5;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`content-${location.pathname}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{ width: '100%', minHeight: '100vh', willChange: 'opacity, transform' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>

      {/* The sweeping transition columns */}
      <motion.div
        key={`overlay-${location.pathname}`}
        className="transition-overlay-container"
      >
        {[...Array(columns)].map((_, i) => (
          <motion.div
            key={i}
            className="transition-column"
            initial={{ scaleY: 1, transformOrigin: 'bottom' }}
            animate={{ scaleY: 0, transformOrigin: 'top' }}
            exit={{ scaleY: 1, transformOrigin: 'bottom' }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: i * 0.05,
            }}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

export const AppShell = () => {
  const [isSelfDestructing, setIsSelfDestructing] = useState(false);
  useScrollProgress();

  useEffect(() => {
    const handleSelfDestruct = () => setIsSelfDestructing(true);
    window.addEventListener('trigger-self-destruct', handleSelfDestruct);

    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    const handleKonami = (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          window.dispatchEvent(new Event('trigger-konami'));
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };
    document.addEventListener('keydown', handleKonami);

    let tapCount = 0;
    let tapTimeout;
    const handleMobileTap = () => {
      tapCount++;
      if (tapCount >= 5) {
        window.dispatchEvent(new Event('trigger-konami'));
        tapCount = 0;
      }
      clearTimeout(tapTimeout);
      tapTimeout = setTimeout(() => {
        tapCount = 0;
      }, 400);
    };
    document.addEventListener('touchstart', handleMobileTap, { passive: true });

    return () => {
      window.removeEventListener('trigger-self-destruct', handleSelfDestruct);
      document.removeEventListener('keydown', handleKonami);
      document.removeEventListener('touchstart', handleMobileTap);
    };
  }, []);

  return (
    <ErrorBoundary>
      <AppContent isSelfDestructing={isSelfDestructing} />
    </ErrorBoundary>
  );
};

const AppContent = ({ isSelfDestructing }) => {
  return (
    <SpotlightTracker>
      <div className={`page-wrapper ${isSelfDestructing ? 'self-destruct-active' : ''}`}>
        <ScrollToTop />
        <DynamicIsland />
        <CommandPalette />
        <MatrixRain />
        <main>
          <AnimatedRoutes />
        </main>
        <Footer />
        <BackToHome />
        <BuyMeCoffee />
      </div>
      <MacDock />
    </SpotlightTracker>
  );
};

const App = () => (
  <Router>
    <AppShell />
  </Router>
);

export default App;
