import { useEffect } from 'react';

// Analytics utility functions
export const trackEvent = (eventName, properties = {}) => {
  // Google Analytics 4
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, properties);
  }
  
  // Console log for development
  if (process.env.NODE_ENV === 'development') {
    console.log('Analytics Event:', eventName, properties);
  }
};

export const trackPageView = (path, title) => {
  // Google Analytics 4
  if (typeof gtag !== 'undefined') {
    gtag('config', process.env.REACT_APP_GA_TRACKING_ID, {
      page_path: path,
      page_title: title,
    });
  }
  
  if (process.env.NODE_ENV === 'development') {
    console.log('Page View:', path, title);
  }
};

// Custom hook for analytics
export const useAnalytics = () => {
  useEffect(() => {
    // Initialize analytics on mount
    if (process.env.NODE_ENV === 'production' && process.env.REACT_APP_GA_TRACKING_ID) {
      // Load Google Analytics script
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.REACT_APP_GA_TRACKING_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', process.env.REACT_APP_GA_TRACKING_ID);
    }
  }, []);

  return {
    trackEvent,
    trackPageView,
  };
};

// Predefined event types for consistency
export const ANALYTICS_EVENTS = {
  // User actions
  USER_LOGIN: 'user_login',
  USER_REGISTER: 'user_register',
  USER_LOGOUT: 'user_logout',
  
  // Image generation
  IMAGE_GENERATE_START: 'image_generate_start',
  IMAGE_GENERATE_SUCCESS: 'image_generate_success',
  IMAGE_GENERATE_ERROR: 'image_generate_error',
  IMAGE_DOWNLOAD: 'image_download',
  
  // Navigation
  PAGE_VIEW: 'page_view',
  BUTTON_CLICK: 'button_click',
  LINK_CLICK: 'link_click',
  
  // Features
  THEME_TOGGLE: 'theme_toggle',
  LANGUAGE_CHANGE: 'language_change',
  
  // Errors
  ERROR_BOUNDARY: 'error_boundary',
  API_ERROR: 'api_error',
};
