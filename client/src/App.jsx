import React, { useContext, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

// Pages
import Home from './pages/Home';
import BuyCredit from './pages/BuyCredit';
import Result from './pages/Result';

// Components
import Navbar from './components/Navbar';
import Login from './components/Login';

// Context
import { Appcontext } from './context/AppContext';
import { useTheme } from './context/ThemeContext';

// Hooks
import { useAnalytics, ANALYTICS_EVENTS } from './hooks/useAnalytics';

const App = () => {
  const { showLogin } = useContext(Appcontext);
  const { isDark } = useTheme();
  const location = useLocation();
  const { trackPageView } = useAnalytics();

  // Track page views
  useEffect(() => {
    trackPageView(location.pathname, document.title);
  }, [location, trackPageView]);

  // Page animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4
  };

  return (
    <>
      <Helmet>
        <title>ARTBOT - AI Image Generator | Transform Text to Stunning Images</title>
        <meta name="description" content="Generate stunning AI images from text in seconds. Free online text-to-image generator powered by advanced AI technology." />
        <meta name="theme-color" content={isDark ? "#1f2937" : "#2563eb"} />
      </Helmet>

      <div className={`min-h-screen transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' 
          : 'bg-gradient-to-b from-teal-50 to-orange-50'
      }`}>
        <div className="px-3 sm:px-6 md:px-10 lg:px-14 xl:px-28">
          <Navbar />
          
          {/* Login Modal */}
          <AnimatePresence>
            {showLogin && <Login />}
          </AnimatePresence>

          {/* Main Content with Page Transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/buy" element={<BuyCredit />} />
                <Route path="/result" element={<Result />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <motion.div
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-400/10 to-pink-600/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>
      </div>
    </>
  );
};

export default App;