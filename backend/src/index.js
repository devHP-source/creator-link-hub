import { env } from './config/env.js'; // first: invalid config stops the server before anything else
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import healthRouter from './routes/health.js';
import youtubeRouter from './routes/youtube.js';
import discordRouter from './routes/discord.js';
import debugRouter from './routes/debug.js';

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

// Number of proxies in front of the app (Render). A wrong value breaks the per-IP rate limits;
// confirm it after a deploy with DEBUG_CLIENT_IP=true and GET /api/debug/ip.
app.set('trust proxy', env.trustProxyHops);
app.use(helmet());
app.use(cors({ origin: allowedOrigins, methods: ['GET', 'POST'] }));

app.use('/api/health', healthRouter);
app.use('/api', globalLimiter);
app.use('/api/youtube', youtubeRouter);
app.use('/api/discord', discordRouter);
if (env.debugClientIp) app.use('/api/debug', debugRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Never send stack traces or upstream details to the client.
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err); // Express closes the connection
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`Server listening on port ${env.port} (${env.nodeEnv})`);
  if (env.debugClientIp) {
    console.warn('DEBUG_CLIENT_IP is on: /api/debug/ip is public. Turn it off after checking.');
  }
  if (env.isProduction && env.isTurnstileTestKey) {
    console.warn(
      'TURNSTILE_SECRET_KEY is a Cloudflare test key: any dummy token passes. Use the real key.',
    );
  }
});
