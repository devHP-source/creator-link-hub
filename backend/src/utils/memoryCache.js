// ttlMs: how long an entry counts as fresh. maxAgeMs (optional): hard ceiling; an older entry is
// treated as missing and a timer deletes it, so nothing stays in memory past that age.
export function createMemoryCache({
  ttlMs,
  maxAgeMs = Infinity,
  now = Date.now,
  setTimer = setTimeout,
  clearTimer = clearTimeout,
}) {
  const entries = new Map();

  function remove(key) {
    const entry = entries.get(key);
    if (!entry) return;
    if (entry.timerId !== null) clearTimer(entry.timerId);
    entries.delete(key);
  }

  function get(key) {
    const entry = entries.get(key);
    if (!entry) return null;

    const age = now() - entry.storedAt;
    if (age >= maxAgeMs) {
      remove(key);
      return null;
    }
    return { value: entry.value, storedAt: entry.storedAt, isFresh: age < ttlMs };
  }

  function set(key, value) {
    remove(key);
    let timerId = null;
    if (Number.isFinite(maxAgeMs)) {
      timerId = setTimer(() => entries.delete(key), maxAgeMs);
      timerId?.unref?.(); // never keeps the process alive
    }
    entries.set(key, { value, storedAt: now(), timerId });
  }

  return { get, set, delete: remove };
}
