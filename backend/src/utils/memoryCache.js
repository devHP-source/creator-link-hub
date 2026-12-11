export function createMemoryCache({ ttlMs, now = Date.now }) {
  const entries = new Map();

  function get(key) {
    const entry = entries.get(key);
    if (!entry) return null;
    return {
      value: entry.value,
      storedAt: entry.storedAt,
      isFresh: now() - entry.storedAt < ttlMs,
    };
  }

  function set(key, value) {
    entries.set(key, { value, storedAt: now() });
  }

  return { get, set };
}
