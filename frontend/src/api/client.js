const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(status) {
    super(`API request failed with status ${status}`);
    this.name = 'ApiError';
    this.status = status;
  }
}

// The server never answered (offline, asleep, timed out). Any other error means it did answer.
export function isNetworkError(error) {
  return error?.name === 'TypeError' || error?.name === 'TimeoutError';
}

async function request(path, init) {
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}

export function getJson(path, { signal } = {}) {
  return request(path, { headers: { Accept: 'application/json' }, signal });
}

export function postJson(path, body, { signal } = {}) {
  return request(path, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
}

export function fetchYouTubeStats(signal) {
  return getJson('/api/youtube/stats', { signal });
}

// Resolves to { videoId, title, publishedAt, thumbnailPath, stale } or { video: null }.
export function fetchLatestVideo(signal) {
  return getJson('/api/youtube/latest', { signal });
}

// Full URL of a path the API returned, e.g. a thumbnail.
export function getApiUrl(path) {
  return `${API_BASE_URL}${path}`;
}

export function fetchDiscordStatus(signal) {
  return getJson('/api/discord/status', { signal });
}

// Resolves to { inviteUrl } once the server has checked the Turnstile token.
export function verifyDiscord(token, signal) {
  return postJson('/api/discord/verify', { token }, { signal });
}

// Fire-and-forget request that wakes a sleeping server (Render cold start).
export function wakeServer() {
  fetch(`${API_BASE_URL}/api/health`).catch(() => {});
}
