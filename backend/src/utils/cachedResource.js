import { createMemoryCache } from './memoryCache.js';

const CACHE_KEY = 'value';

// One remote value kept in memory: served fresh until ttlMs, then loaded again. If loading fails,
// the last good value is returned as stale and the next attempt waits failureBackoffMs.
// maxStaleMs is the hard ceiling: an older value is dropped from memory and never served.
export function createCachedResource({
  name,
  load,
  ttlMs,
  maxStaleMs,
  failureBackoffMs,
  describeError,
  now = Date.now,
  setTimer,
  clearTimer,
  logger = console,
}) {
  const cache = createMemoryCache({ ttlMs, maxAgeMs: maxStaleMs, now, setTimer, clearTimer });
  let inFlight = null;
  let lastFailureAt = null;

  async function refresh() {
    try {
      const value = await load();
      cache.set(CACHE_KEY, value);
      lastFailureAt = null;
      return { value, stale: false };
    } catch (error) {
      lastFailureAt = now();
      logger.error(`${name} refresh failed: ${describeError(error)}`);
      const cached = cache.get(CACHE_KEY);
      return cached ? { value: cached.value, stale: true } : null;
    }
  }

  // Resolves to { value, stale } or null when nothing is available.
  async function get() {
    const cached = cache.get(CACHE_KEY);
    if (cached?.isFresh) return { value: cached.value, stale: false };

    const isBackingOff = lastFailureAt !== null && now() - lastFailureAt < failureBackoffMs;
    if (isBackingOff) return cached ? { value: cached.value, stale: true } : null;

    // Concurrent requests share one upstream call.
    inFlight ??= refresh().finally(() => {
      inFlight = null;
    });
    return inFlight;
  }

  // Drops the value now instead of at maxStaleMs, e.g. when it is no longer needed.
  function clear() {
    cache.delete(CACHE_KEY);
    lastFailureAt = null;
  }

  return { get, clear };
}
