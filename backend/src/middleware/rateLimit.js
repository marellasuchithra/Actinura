import rateLimit from 'express-rate-limit';

const isDev = process.env.NODE_ENV !== 'production';

// Helper to identify local development / testing traffic
const isLocalOrDev = (req) => {
  if (isDev) return true;
  const ip = req.ip || req.connection?.remoteAddress || '';
  const host = req.headers?.host || '';
  return ip === '127.0.0.1' || ip === '::1' || ip.includes('127.0.0.1') || host.includes('localhost') || host.includes('127.0.0.1');
};

// Global API rate limiter (relaxed in development, 500 in production)
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isDev ? 50000 : 500,
  skip: isLocalOrDev,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many requests from this IP address. Please try again after 15 minutes.'
    }
  }
});

// Strict login rate limiter to protect against brute-force attacks
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isDev ? 1000 : 10,
  skip: isLocalOrDev,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many failed login attempts. Account access is temporarily suspended for 15 minutes.'
    }
  }
});

// Registration / Enquiry submission rate limiter to stop bot spam (bypassed in dev/testing)
export const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isDev ? 50000 : 100,
  skip: isLocalOrDev,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many registration requests from this network. Please try again later.'
    }
  }
});
