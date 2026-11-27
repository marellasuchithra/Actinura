import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import coursesRoutes from './routes/coursesRoutes.js';
import enquiriesRoutes from './routes/enquiriesRoutes.js';
import faqsRoutes from './routes/faqsRoutes.js';
import paymentsRoutes from './routes/paymentsRoutes.js';
import hackathonsRoutes from './routes/hackathonsRoutes.js';
import { apiLimiter, authLimiter, enquiryLimiter } from './middleware/rateLimit.js';
import { sanitizeBody } from './middleware/validator.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Headers via Helmet with Content-Security-Policy & HSTS
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", 'https://checkout.razorpay.com'],
        frameSrc: ["'self'", 'https://api.razorpay.com', 'https://checkout.razorpay.com'],
        imgSrc: ["'self'", 'data:', 'https:'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        connectSrc: ["'self'", 'https://api.razorpay.com', 'https://lumberjack.razorpay.com']
      }
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true }
  })
);

// Trust first proxy for accurate client IP identification (e.g. reverse proxy / tunnels)
app.set('trust proxy', 1);

// CORS configuration with whitelist
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'https://actinura.com'
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        process.env.NODE_ENV !== 'production' ||
        allowedOrigins.includes(origin) ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1') ||
        origin.endsWith('.trycloudflare.com') ||
        origin.endsWith('.loca.lt')
      ) {
        return callback(null, true);
      }
      return callback(new Error('CORS policy: Access denied for this origin.'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Razorpay-Signature']
  })
);

// Payload size limit to prevent Denial of Service (DoS) memory exhaustion
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

// Input sanitization against script tags
app.use(sanitizeBody);

// Apply Global Rate Limiting
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Actinura Tech Academy API',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Mount Routes with specialized rate limits
app.use('/api/admin', authLimiter, authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/enquiries', enquiriesRoutes);
app.use('/api/faqs', faqsRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/hackathons', hackathonsRoutes);

// Safe centralized error handler (sanitizes error details)
app.use((err, req, res, next) => {
  const isProduction = process.env.NODE_ENV === 'production';
  const statusCode = err.status || 500;
  
  if (!isProduction) {
    console.error('[Error Stack]', err.stack || err.message);
  }

  res.status(statusCode).json({
    error: {
      message: isProduction && statusCode === 500 
        ? 'An unexpected error occurred. Please contact Actinura support.' 
        : (err.message || 'Internal Server Error'),
      status: statusCode
    }
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[Actinura API] Server running on port ${PORT}`);
  });
}

export default app;
