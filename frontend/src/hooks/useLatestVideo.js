import { useEffect, useState } from 'react';
import { fetchLatestVideo, getApiUrl } from '../api/client.js';
import {
  LATEST_VIDEO_FALLBACK_AFTER_MS,
  LATEST_VIDEO_REQUEST_TIMEOUT_MS,
  LATEST_VIDEO_RETRY_MS,
} from '../config/timing.js';

const THUMBNAIL_PATH_PREFIX = '/api/youtube/thumbnail/'; // never load an image from anywhere else

const LOADING = { status: 'loading', video: null };
const UNAVAILABLE = { status: 'unavailable', video: null };

function toState(data) {
  if (data?.video === null) return UNAVAILABLE; // the channel has no videos

  const { videoId, title, thumbnailPath } = data ?? {};
  const isValid =
    typeof videoId === 'string' &&
    typeof title === 'string' &&
    typeof thumbnailPath === 'string' &&
    thumbnailPath.startsWith(THUMBNAIL_PATH_PREFIX);
  if (!isValid) throw new Error('Unexpected latest video response');

  return {
    status: 'ready',
    video: {
      title,
      url: `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
      thumbnailUrl: getApiUrl(thumbnailPath),
    },
  };
}

// status: 'loading', then 'ready' with a video, or 'unavailable' (no videos, or no answer after
// LATEST_VIDEO_FALLBACK_AFTER_MS; keeps retrying). isEnabled: false on mobile, which has no tile,
// and until the visitor agrees to the Terms; then nothing is requested and the tile links the channel.
export function useLatestVideo(isEnabled) {
  const [latest, setLatest] = useState(LOADING);

  useEffect(() => {
    if (!isEnabled) return undefined;

    let isActive = true;
    let retryTimerId = null;
    let controller = null;

    async function load() {
      controller = new AbortController();
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(LATEST_VIDEO_REQUEST_TIMEOUT_MS),
      ]);

      try {
        const next = toState(await fetchLatestVideo(signal));
        if (isActive) setLatest(next);
      } catch {
        if (isActive) retryTimerId = setTimeout(load, LATEST_VIDEO_RETRY_MS);
      }
    }

    const fallbackTimerId = setTimeout(() => {
      setLatest((current) => (current.status === 'loading' ? UNAVAILABLE : current));
    }, LATEST_VIDEO_FALLBACK_AFTER_MS);

    load();

    return () => {
      isActive = false;
      clearTimeout(fallbackTimerId);
      clearTimeout(retryTimerId);
      controller?.abort();
    };
  }, [isEnabled]);

  return isEnabled ? latest : UNAVAILABLE;
}
