import React from 'react';
import { motion } from 'framer-motion';

const Loading = ({ text = 'Loading...', size = 'medium', fullScreen = false }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
  };

  const textSizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  };

  const containerClasses = fullScreen
    ? 'fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50'
    : 'flex items-center justify-center p-4';

  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center space-y-4">
        {/* Animated Spinner */}
        <motion.div
          className={`${sizeClasses[size]} border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full`}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Loading Text */}
        <motion.p
          className={`${textSizeClasses[size]} text-gray-600 dark:text-gray-300 font-medium`}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        >
          {text}
        </motion.p>
      </div>
    </div>
  );
};

// Skeleton Loading Component
export const SkeletonLoader = ({ className = '', rows = 3 }) => {
  return (
    <div className={`animate-pulse ${className}`}>
      {[...Array(rows)].map((_, index) => (
        <div
          key={index}
          className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 last:mb-0"
          style={{ width: `${100 - Math.random() * 30}%` }}
        />
      ))}
    </div>
  );
};

// Shimmer Loading Component
export const ShimmerLoader = ({ className = '', height = 'h-48' }) => {
  return (
    <div className={`${height} ${className} bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-gray-600/20 to-transparent transform -skew-x-12 animate-shimmer" />
    </div>
  );
};

export default Loading;
