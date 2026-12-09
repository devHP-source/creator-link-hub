import { env } from './config/env.js'; // first: invalid config stops the server before anything else
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import healthRouter from './routes/health.js';
import youtubeRouter from './routes/youtube.js';

const DEV_CLIENT_ORIGIN = 'http://localhost:5173';
const GLOBAL_RATE_WINDOW_MS = 15 * 60 * 1000;
const GLOBAL_RATE_LIMIT = 300; // per IP per window; the client polls stats once a minute

const allowedOrigins = env.isProduction
  ? [env.clientOrigin]
  : [...new Set([env.clientOrigin, DEV_CLIENT_ORIGIN])];

const globalLimiter = rateLimit({
  windowMs: GLOBAL_RATE_WINDOW_MS,
  limit: GLOBAL_RATE_LIMIT,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests. Try again in a few minutes.' },
});

const app = express();

app.set('trust proxy', 1); // Render sits behind one proxy; needed for the real client IP
app.use(helmet());
app.use(cors({ origin: allowedOrigins, methods: ['GET', 'POST'] }));

// Health is mounted before the limiter so Render's health checks are never throttled.
app.use('/api/health', healthRouter);
app.use('/api', globalLimiter);
app.use('/api/youtube', youtubeRouter);

// Unknown routes: JSON 404 instead of Express's default HTML page.
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Never send stack traces or upstream details to the client.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`Server listening on http://localhost:${env.port}`);
});
