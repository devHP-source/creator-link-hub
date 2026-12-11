import express, { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';
import { createTurnstileService } from '../services/turnstile-service.js';

const VERIFY_RATE_WINDOW_MS = 10 * 60 * 1000;
const VERIFY_RATE_LIMIT = 10; // per IP per window
const VERIFY_BODY_LIMIT = '4kb';
const MAX_TOKEN_LENGTH = 2048; // Turnstile tokens are at most 2048 characters

const turnstileService = createTurnstileService({
  secretKey: env.turnstileSecretKey,
  allowedHostnames: env.turnstileHostnames,
  skipHostnameCheck: env.isTurnstileTestKey,
});

// Mounted on the POST route only, so CORS preflight requests don't use up attempts.
const verifyLimiter = rateLimit({
  windowMs: VERIFY_RATE_WINDOW_MS,
  limit: VERIFY_RATE_LIMIT,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many attempts. Try again in a few minutes.' },
});

const ERRORS = {
  missingToken: 'A verification token is required.',
  closed: 'Discord invites are closed right now.',
  rejected: 'Verification failed. Try again.',
  unavailable: 'Verification is temporarily unavailable. Try again shortly.',
};

function isValidToken(token) {
  return typeof token === 'string' && token.length > 0 && token.length <= MAX_TOKEN_LENGTH;
}

const router = Router();

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

router.get('/status', (req, res) => {
  res.json({ status: env.discordStatus });
});

router.post(
  '/verify',
  verifyLimiter,
  express.json({ limit: VERIFY_BODY_LIMIT }),
  async (req, res) => {
    const token = req.body?.token;
    if (!isValidToken(token)) {
      res.status(400).json({ error: ERRORS.missingToken });
      return;
    }

    // Checked before siteverify: no reason to spend the token when invites are closed.
    if (env.discordStatus !== 'open') {
      res.status(403).json({ error: ERRORS.closed });
      return;
    }

    const result = await turnstileService.verifyToken(token, req.ip);
    if (!result.ok) {
      const isUnavailable = result.reason === 'unavailable';
      res
        .status(isUnavailable ? 503 : 403)
        .json({ error: isUnavailable ? ERRORS.unavailable : ERRORS.rejected });
      return;
    }

    res.json({ inviteUrl: env.discordInviteUrl });
  },
);

// Malformed JSON bodies get the same 400 as a missing token, never a parser message.
router.use((err, req, res, next) => {
  if (err?.type === 'entity.parse.failed' || err?.type === 'entity.too.large') {
    res.status(400).json({ error: ERRORS.missingToken });
    return;
  }
  next(err);
});

export default router;
