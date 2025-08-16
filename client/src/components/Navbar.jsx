import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Assets and Context
import { assets } from '../assets/assets';
import { Appcontext } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

// Components
import ThemeToggle from './ThemeToggle';
import LanguageSelector from './LanguageSelector';

// Hooks
import { useAnalytics, ANALYTICS_EVENTS } from '../hooks/useAnalytics';

const Navbar = () => {
  const { user, setshowLogin, setUser, setToken } = useContext(Appcontext);
  const { isDark } = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { trackEvent } = useAnalytics();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    navigate('/');
    trackEvent(ANALYTICS_EVENTS.USER_LOGOUT);
  };

  const handleLoginClick = () => {
    setshowLogin(true);
    trackEvent(ANALYTICS_EVENTS.BUTTON_CLICK, { button: 'login' });
  };

  const handlePricingClick = () => {
    navigate('/buy');
    trackEvent(ANALYTICS_EVENTS.BUTTON_CLICK, { button: 'pricing' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between py-4 relative"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2 group">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-200 blur" />
        </motion.div>
        <span className={`hidden sm:block text-xl font-bold ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          ARTBOT
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-6">
        <ThemeToggle />
        <LanguageSelector />
        
        {user ? (
          <div className="flex items-center space-x-4">
            {/* Credits Display */}
            <motion.button
              onClick={() => navigate('/buy')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 ${
                isDark 
                  ? 'bg-blue-900/50 hover:bg-blue-800/60 text-blue-200' 
                  : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <img className="w-5 h-5" src={assets.credit_star} alt="" />
              <span className="text-sm font-medium">{t('creditsLeft')}: 50</span>
            </motion.button>

            {/* User Profile Dropdown */}
            <div className="relative group">
              <motion.div
                className="flex items-center space-x-3 cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <span className={`text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {t('hi')}, {user.name}
                </span>
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                  <img 
                    src={assets.profile_icon} 
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    {t('logout')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <motion.button
              onClick={handlePricingClick}
              className={`text-sm font-medium transition-colors duration-200 ${
                isDark 
                  ? 'text-gray-300 hover:text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('pricing')}
            </motion.button>
            
            <motion.button
              onClick={handleLoginClick}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('login')}
            </motion.button>
          </div>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center space-x-2">
        <ThemeToggle className="w-10 h-10" />
        
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`p-2 rounded-lg transition-colors duration-200 ${
            isDark
              ? 'hover:bg-gray-800 text-gray-300'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 md:hidden"
          >
            <div className="p-4 space-y-4">
              <LanguageSelector className="w-full" />
              
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 pb-3 border-b border-gray-200 dark:border-gray-700">
                    <img src={assets.profile_icon} alt="" className="w-8 h-8 rounded-full" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('hi')}, {user.name}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => navigate('/buy')}
                    className="w-full flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg"
                  >
                    <img className="w-5 h-5" src={assets.credit_star} alt="" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      {t('creditsLeft')}: 50
                    </span>
                  </button>
                  
                  <button
                    onClick={logout}
                    className="w-full text-left p-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                  >
                    {t('logout')}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={handlePricingClick}
                    className="w-full text-left p-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  >
                    {t('pricing')}
                  </button>
                  
                  <button
                    onClick={handleLoginClick}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg font-medium text-center"
                  >
                    {t('login')}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;