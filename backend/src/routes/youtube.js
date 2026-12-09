import { Router } from 'express';
import { env } from '../config/env.js';
import { createYouTubeService } from '../services/youtube-service.js';

const youtubeService = createYouTubeService({
  apiKey: env.youtubeApiKey,
  handle: env.youtubeHandle,
});

const router = Router();

router.get('/stats', async (req, res) => {
  const stats = await youtubeService.getChannelStats();
  res.set('Cache-Control', 'no-store');

  if (!stats) {
    res.status(503).json({ error: 'YouTube stats are temporarily unavailable.' });
    return;
  }

  res.json(stats);
});

export default router;
