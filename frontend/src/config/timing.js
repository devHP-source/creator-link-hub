export const SKELETON_MIN_MS = 400; // Minimum time skeletons stay visible on first load, so the reveal never flashes.

export const YOUTUBE_POLL_MS = 60 * 1000; // live count refresh while the tab is visible
export const STATS_FALLBACK_AFTER_MS = 8 * 1000; // show the configured fallback count after this long without an answer
export const STATS_RETRY_MS = 5 * 1000; // retry cadence until the first answer (Render cold start)
export const STATS_REQUEST_TIMEOUT_MS = 10 * 1000;
