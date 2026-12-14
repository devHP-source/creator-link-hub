import { createCachedResource } from '../utils/cachedResource.js';

const CHANNELS_API_URL = 'https://www.googleapis.com/youtube/v3/channels';
const PLAYLIST_ITEMS_API_URL = 'https://www.googleapis.com/youtube/v3/playlistItems';
const THUMBNAIL_BASE_URL = 'https://i.ytimg.com/vi';
const THUMBNAIL_FILE = 'hqdefault.jpg'; // exists for every video
const THUMBNAIL_CONTENT_TYPE = 'image/jpeg';
const THUMBNAIL_MAX_BYTES = 1024 * 1024;

const STATS_TTL_MS = 5 * 60 * 1000;
const LATEST_VIDEO_TTL_MS = 10 * 60 * 1000;
const THUMBNAIL_TTL_MS = 6 * 60 * 60 * 1000; // the owner can change it after uploading
const MAX_STALE_MS = 24 * 60 * 60 * 1000; // YouTube data is never kept or served past this age
const FAILURE_BACKOFF_MS = 60 * 1000; // after a failure, wait before calling YouTube again
const REQUEST_TIMEOUT_MS = 5 * 1000;

const VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export const THUMBNAIL_STATUS = Object.freeze({
  ok: 'ok',
  notFound: 'not_found',
  unavailable: 'unavailable',
});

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

function isVideoId(value) {
  return typeof value === 'string' && VIDEO_ID_PATTERN.test(value);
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

function toVideo(snippet) {
  const videoId = snippet?.resourceId?.videoId;
  if (!isVideoId(videoId) || typeof snippet.title !== 'string') {
    throw new UpstreamError('YouTube API returned an unexpected latest video');
  }
  return { videoId, title: snippet.title, publishedAt: snippet.publishedAt ?? null };
}

export function createYouTubeService({
  apiKey,
  handle,
  fetchImpl = globalThis.fetch,
  now = Date.now,
  setTimer,
  clearTimer,
  logger = console,
}) {
  // Both are resolved from the handle on the first successful channels call.
  let channelId = null;
  let uploadsPlaylistId = null;
  let thumbnail = null; // { videoId, resource } of the latest video only

  function createResource(name, ttlMs, load) {
    return createCachedResource({
      name,
      load,
      ttlMs,
      maxStaleMs: MAX_STALE_MS,
      failureBackoffMs: FAILURE_BACKOFF_MS,
      describeError,
      now,
      setTimer,
      clearTimer,
      logger,
    });
  }

  async function requestJson(url, params) {
    const query = new URLSearchParams({ ...params, key: apiKey });
    const response = await fetchImpl(`${url}?${query}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new UpstreamError(`YouTube API responded with status ${response.status}`);
    }
    return response.json();
  }

  async function requestStats() {
    const body = await requestJson(CHANNELS_API_URL, {
      part: 'statistics,contentDetails',
      ...(channelId ? { id: channelId } : { forHandle: handle }),
    });
    const channel = body?.items?.[0];
    if (!channel?.id) {
      throw new UpstreamError('YouTube API returned no channel for the configured handle');
    }

    channelId = channel.id;
    uploadsPlaylistId = channel.contentDetails?.relatedPlaylists?.uploads ?? uploadsPlaylistId;
    return toStats(channel.statistics, now());
  }

  // Resolves to a video, or null when the channel has none.
  async function requestLatestVideo() {
    if (!uploadsPlaylistId) await statsResource.get(); // the same call also finds the playlist
    if (!uploadsPlaylistId) {
      throw new UpstreamError('the uploads playlist is not known yet');
    }

    const body = await requestJson(PLAYLIST_ITEMS_API_URL, {
      part: 'snippet',
      playlistId: uploadsPlaylistId,
      maxResults: '1',
    });
    const item = body?.items?.[0];
    return item ? toVideo(item.snippet) : null;
  }

  async function requestThumbnail(videoId) {
    const response = await fetchImpl(`${THUMBNAIL_BASE_URL}/${videoId}/${THUMBNAIL_FILE}`, {
      headers: { Accept: THUMBNAIL_CONTENT_TYPE },
      redirect: 'error',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new UpstreamError(`thumbnail download responded with status ${response.status}`);
    }
    if (response.headers.get('content-type') !== THUMBNAIL_CONTENT_TYPE) {
      throw new UpstreamError('thumbnail download returned an unexpected content type');
    }
    if (Number(response.headers.get('content-length')) > THUMBNAIL_MAX_BYTES) {
      throw new UpstreamError('thumbnail download is too large');
    }

    const image = Buffer.from(await response.arrayBuffer());
    if (image.length > THUMBNAIL_MAX_BYTES) {
      throw new UpstreamError('thumbnail download is too large');
    }
    return image;
  }

  const statsResource = createResource('YouTube stats', STATS_TTL_MS, requestStats);
  const latestVideoResource = createResource(
    'YouTube latest video',
    LATEST_VIDEO_TTL_MS,
    requestLatestVideo,
  );

  // Resolves to { subscriberCount, hidden, fetchedAt, stale } or null when nothing is available.
  async function getChannelStats() {
    const result = await statsResource.get();
    return result ? { ...result.value, stale: result.stale } : null;
  }

  // Resolves to { video, stale } (video is null when the channel has none),
  // or null when nothing is available.
  async function getLatestVideo() {
    const result = await latestVideoResource.get();
    return result ? { video: result.value, stale: result.stale } : null;
  }

  // Not an open proxy: only the latest video's thumbnail, downloaded with our own copy of its ID.
  // Resolves to { status, image }; image is a Buffer when status is 'ok'.
  async function getThumbnail(videoId) {
    if (!isVideoId(videoId)) return { status: THUMBNAIL_STATUS.notFound };

    const latest = await getLatestVideo();
    const latestId = latest?.video?.videoId;
    if (videoId !== latestId) return { status: THUMBNAIL_STATUS.notFound };

    if (thumbnail?.videoId !== latestId) {
      thumbnail?.resource.clear(); // the old video's image leaves memory now, not after 24 hours
      thumbnail = {
        videoId: latestId,
        resource: createResource('YouTube thumbnail', THUMBNAIL_TTL_MS, () =>
          requestThumbnail(latestId),
        ),
      };
    }

    const result = await thumbnail.resource.get();
    return result
      ? { status: THUMBNAIL_STATUS.ok, image: result.value }
      : { status: THUMBNAIL_STATUS.unavailable };
  }

  return { getChannelStats, getLatestVideo, getThumbnail };
}
