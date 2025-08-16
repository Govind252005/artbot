import { RateLimiterMemory } from 'rate-limiter-flexible';
import { logger } from '../config/logger.js';

// Rate limiters for different endpoints
const rateLimiters = {
  // General API limiter
  general: new RateLimiterMemory({
    keyFunc: (req) => req.ip,
    points: 100, // Number of requests
    duration: 60, // Per 60 seconds
    blockDuration: 60, // Block for 60 seconds if exceeded
  }),
  
  // Auth endpoints (login/register)
  auth: new RateLimiterMemory({
    keyFunc: (req) => req.ip,
    points: 5, // Number of requests
    duration: 60, // Per 60 seconds
    blockDuration: 300, // Block for 5 minutes if exceeded
  }),
  
  // Image generation endpoint
  imageGeneration: new RateLimiterMemory({
    keyFunc: (req) => req.ip,
    points: 10, // Number of requests
    duration: 60, // Per 60 seconds
    blockDuration: 120, // Block for 2 minutes if exceeded
  }),
};

// Rate limiting middleware factory
export const createRateLimit = (type = 'general') => {
  return async (req, res, next) => {
    const limiter = rateLimiters[type];
    
    if (!limiter) {
      logger.warn(`Unknown rate limiter type: ${type}`);
      return next();
    }
    
    try {
      const result = await limiter.consume(req.ip);
      
      // Add rate limit headers
      res.set({
        'X-RateLimit-Limit': limiter.points,
        'X-RateLimit-Remaining': result.remainingPoints,
        'X-RateLimit-Reset': new Date(Date.now() + result.msBeforeNext),
      });
      
      next();
    } catch (rejRes) {
      // Rate limit exceeded
      const retryAfter = Math.round(rejRes.msBeforeNext / 1000) || 1;
      
      res.set({
        'X-RateLimit-Limit': limiter.points,
        'X-RateLimit-Remaining': 0,
        'X-RateLimit-Reset': new Date(Date.now() + rejRes.msBeforeNext),
        'Retry-After': retryAfter,
      });
      
      logger.warn('Rate limit exceeded', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        endpoint: req.path,
        type,
      });
      
      res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.',
        retryAfter,
      });
    }
  };
};

// General rate limiter for all routes
export const rateLimitHandler = createRateLimit('general');
