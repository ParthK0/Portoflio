import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { CommandPalette } from './components/CommandPalette';
import { LoadingScreen } from './components/LoadingScreen';
import { PageTransition } from './components/PageTransition';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<div className="min-h-screen bg-[#111111]" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/work" element={<PageTransition><WorkPage /></PageTransition>} />
          <Route path="/work/:slug" element={<PageTransition><ProjectDetailPage /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/beyond" element={<Navigate to="/about" replace />} />
          <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return sessionStorage.getItem('parth_portfolio_booted') !== 'true';
    } catch {
      return true;
    }
  });

  const handleLoadingComplete = () => {
    setIsLoading(false);
    try {
      sessionStorage.setItem('parth_portfolio_booted', 'true');
    } catch {
      // sessionStorage may be disabled
    }
  };

  // Listen for replay boot sequence event from Command Palette
  useEffect(() => {
    const handleReplay = () => setIsLoading(true);
    window.addEventListener('replay-boot-sequence', handleReplay);
    return () => window.removeEventListener('replay-boot-sequence', handleReplay);
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          {isLoading && (
            <LoadingScreen onComplete={handleLoadingComplete} />
          )}
        </AnimatePresence>

        <div className="min-h-screen bg-[#111111] text-[#FFFFFF] selection:bg-[var(--accent-primary)] selection:text-[#111111] font-sans flex flex-col justify-between">
          <ScrollToTop />
          <Navbar />
          <main className="flex-1 flex flex-col">
            <AnimatedRoutes />
          </main>
          <Footer />
          <CommandPalette />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
