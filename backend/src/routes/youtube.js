import { Router } from 'express';
import { env } from '../config/env.js';
import { createYouTubeService, THUMBNAIL_STATUS } from '../services/youtubeService.js';

const THUMBNAIL_PATH = '/api/youtube/thumbnail';
const THUMBNAIL_CACHE_CONTROL = 'public, max-age=3600';

const youtubeService = createYouTubeService({
  apiKey: env.youtubeApiKey,
  handle: env.youtubeHandle,
});

const router = Router();

// Default for every answer, errors included; only a served thumbnail overrides it.
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

router.get('/stats', async (req, res) => {
  const stats = await youtubeService.getChannelStats();

  if (!stats) {
    res.status(503).json({ error: 'YouTube stats are temporarily unavailable.' });
    return;
  }

  res.json(stats);
});

router.get('/latest', async (req, res) => {
  const latest = await youtubeService.getLatestVideo();

  if (!latest) {
    res.status(503).json({ error: 'The latest video is temporarily unavailable.' });
    return;
  }
  if (!latest.video) {
    res.json({ video: null });
    return;
  }

  const { videoId, title, publishedAt } = latest.video;
  res.json({
    videoId,
    title,
    publishedAt,
    thumbnailPath: `${THUMBNAIL_PATH}/${videoId}`,
    stale: latest.stale,
  });
});

router.get('/thumbnail/:videoId', async (req, res) => {
  const { status, image } = await youtubeService.getThumbnail(req.params.videoId);

  if (status === THUMBNAIL_STATUS.notFound) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  if (status === THUMBNAIL_STATUS.unavailable) {
    res.status(503).json({ error: 'The thumbnail is temporarily unavailable.' });
    return;
  }

  res.set({
    'Cache-Control': THUMBNAIL_CACHE_CONTROL,
    // Helmet's default (same-origin) would stop the frontend's <img> from showing it.
    'Cross-Origin-Resource-Policy': 'cross-origin',
  });
  res.type('jpeg').send(image);
});

// A malformed escape in the URL (e.g. "%E0%A4%A") is just another unknown ID.
router.use((err, req, res, next) => {
  if (err instanceof URIError) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  next(err);
});

export default router;
