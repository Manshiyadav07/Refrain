import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDB, getIsDBConnected } from './config/db.js';

// Import Routes
import authRoutes from './routes/auth.js';
import goalRoutes from './routes/goals.js';
import assessmentRoutes from './routes/assessments.js';
import journalRoutes from './routes/journal.js';
import communityRoutes from './routes/community.js';
import messageRoutes from './routes/messages.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });
if (!process.env.MONGO_URI) {
  dotenv.config();
}

const app = express();

// Trust first proxy when deployed behind Render / Railway / Vercel / Nginx
app.set('trust proxy', 1);

// Security HTTP headers
app.use(helmet());

// CORS Configuration (supports comma-separated CLIENT_URL in production)
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((origin) => origin.trim())
  : null;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || !allowedOrigins || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS policy'));
    },
    credentials: true
  })
);

// Parse JSON bodies (5mb limit supports Base64 profile avatar uploads up to 2MB)
app.use(express.json({ limit: '5mb' }));

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again shortly.' }
});

// Stricter rate limiter for login & signup brute-force protection
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many authentication attempts. Please wait 15 minutes and try again.' }
});

app.use('/api', apiLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/signup', authLimiter);

// Ensure MongoDB Atlas connection before handling API requests (serverless-safe cached promise)
app.use(async (req, res, next) => {
  if (!req.path.startsWith('/api')) {
    return next();
  }

  if (req.path === '/api/health') {
    if (process.env.VERCEL && !getIsDBConnected()) {
      await connectDB().catch(() => {});
    }
    return next();
  }

  if (!getIsDBConnected()) {
    try {
      await connectDB();
    } catch {
      return res.status(503).json({
        message:
          'MongoDB Atlas is currently connecting or unreachable. Please verify your IP whitelist (0.0.0.0/0) in MongoDB Atlas Network Access and try again in a few seconds.'
      });
    }
  }

  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/messages', messageRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    dbConnected: getIsDBConnected(),
    timestamp: new Date().toISOString(),
    service: 'Refrain Backend API'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

const startServer = () => {
  if (!process.env.JWT_SECRET?.trim()) {
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ Fatal: JWT_SECRET environment variable is required in production.');
      process.exit(1);
    }
    console.warn('⚠️ Warning: JWT_SECRET is not set. Authentication endpoints will reject requests until configured.');
  }

  app.listen(PORT, () => {
    console.log(`🚀 Refrain Express Server running on port ${PORT}`);
    console.log(`👉 Health check: http://localhost:${PORT}/api/health`);
  });
  connectDB().catch(() => {});
};

// Only start an HTTP listener when run directly in local development (never on Vercel or when imported)
const isDirectRun =
  !process.env.VERCEL &&
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  startServer();
}

export default app;
