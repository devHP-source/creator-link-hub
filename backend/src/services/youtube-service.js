import { createMemoryCache } from '../utils/memory-cache.js';

const CHANNELS_API_URL = 'https://www.googleapis.com/youtube/v3/channels';
const CACHE_KEY = 'channel-stats';
const CACHE_TTL_MS = 5 * 60 * 1000;
const FAILURE_BACKOFF_MS = 60 * 1000; // after a failure, wait before calling YouTube again
const REQUEST_TIMEOUT_MS = 5 * 1000;

// Messages of this error are written by us and never contain the request URL (it holds the key).
class UpstreamError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UpstreamError';
  }
}

function describeError(error) {
  if (error instanceof UpstreamError) return error.message;
  return error?.name ?? 'UnknownError'; // e.g. TimeoutError, TypeError (network); no details
}

function toStats(statistics, fetchedAtMs) {
  const hidden = statistics?.hiddenSubscriberCount === true;
  const count = Number(statistics?.subscriberCount);
  if (!hidden && !Number.isFinite(count)) {
    throw new UpstreamError('YouTube API returned no subscriber count');
  }
  return {
    subscriberCount: hidden ? null : count,
    hidden,
    fetchedAt: new Date(fetchedAtMs).toISOString(),
  };
}

export function createYouTubeService({
  apiKey,
  handle,
  fetchImpl = globalThis.fetch,
  now = Date.now,
  logger = console,
}) {
  const cache = createMemoryCache({ ttlMs: CACHE_TTL_MS, now });
  let channelId = null; // resolved from the handle on the first successful call
  let inFlight = null;
  let lastFailureAt = null;

  async function requestStats() {
    const params = new URLSearchParams({ part: 'statistics', key: apiKey });
    if (channelId) params.set('id', channelId);
    else params.set('forHandle', handle);

    const response = await fetchImpl(`${CHANNELS_API_URL}?${params}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new UpstreamError(`YouTube API responded with status ${response.status}`);
    }

    const body = await response.json();
    const channel = body?.items?.[0];
    if (!channel?.id) {
      throw new UpstreamError('YouTube API returned no channel for the configured handle');
    }

    const stats = toStats(channel.statistics, now());
    channelId = channel.id;
    return stats;
  }

  async function refresh() {
    try {
      const stats = await requestStats();
      cache.set(CACHE_KEY, stats);
      lastFailureAt = null;
      return { ...stats, stale: false };
    } catch (error) {
      lastFailureAt = now();
      logger.error(`YouTube stats refresh failed: ${describeError(error)}`);
      const cached = cache.get(CACHE_KEY);
      return cached ? { ...cached.value, stale: true } : null;
    }
  }

  // Resolves to { subscriberCount, hidden, fetchedAt, stale } or null when nothing is available.
  async function getChannelStats() {
    const cached = cache.get(CACHE_KEY);
    if (cached?.isFresh) return { ...cached.value, stale: false };

    const isBackingOff = lastFailureAt !== null && now() - lastFailureAt < FAILURE_BACKOFF_MS;
    if (isBackingOff) return cached ? { ...cached.value, stale: true } : null;

    // Concurrent requests share one upstream call.
    inFlight ??= refresh().finally(() => {
      inFlight = null;
    });
    return inFlight;
  }

  return { getChannelStats };
}
