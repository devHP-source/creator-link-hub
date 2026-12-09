import { useEffect, useState } from 'react';
import { fetchYouTubeStats } from '../api/client.js';
import {
  STATS_FALLBACK_AFTER_MS,
  STATS_REQUEST_TIMEOUT_MS,
  STATS_RETRY_MS,
  YOUTUBE_POLL_MS,
} from '../config/timing.js';

const INITIAL_STATE = { status: 'loading', subscriberCount: null, hidden: false };

function isValidStats(data) {
  if (data?.hidden === true) return true;
  return Number.isFinite(data?.subscriberCount);
}

function isPageVisible() {
  return document.visibilityState === 'visible';
}

// status: 'loading' until the first answer, 'fallback' after STATS_FALLBACK_AFTER_MS without
// one, 'live' once the server answers. A later failure keeps the last live value on screen.
export function useYouTubeStats(fallbackCount) {
  const [stats, setStats] = useState(INITIAL_STATE);

  useEffect(() => {
    let isActive = true;
    let hasLiveValue = false;
    let pollTimerId = null;
    let isPollDue = false; // a poll came due while the tab was hidden
    let controller = null;

    function scheduleNext(delayMs) {
      clearTimeout(pollTimerId);
      pollTimerId = setTimeout(() => {
        if (isPageVisible()) load();
        else isPollDue = true;
      }, delayMs);
    }

    async function load() {
      controller?.abort();
      controller = new AbortController();
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(STATS_REQUEST_TIMEOUT_MS),
      ]);

      try {
        const data = await fetchYouTubeStats(signal);
        if (!isActive) return;
        if (!isValidStats(data)) throw new Error('Unexpected stats response');

        hasLiveValue = true;
        setStats({
          status: 'live',
          subscriberCount: data.hidden ? null : data.subscriberCount,
          hidden: data.hidden === true,
        });
        scheduleNext(YOUTUBE_POLL_MS);
      } catch {
        if (!isActive) return;
        scheduleNext(hasLiveValue ? YOUTUBE_POLL_MS : STATS_RETRY_MS);
      }
    }

    function handleVisibilityChange() {
      if (isPageVisible() && isPollDue) {
        isPollDue = false;
        load();
      }
    }

    const fallbackTimerId = setTimeout(() => {
      if (hasLiveValue) return;
      setStats({ status: 'fallback', subscriberCount: fallbackCount, hidden: false });
    }, STATS_FALLBACK_AFTER_MS);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    load(); // also wakes a sleeping Render instance as early as possible

    return () => {
      isActive = false;
      clearTimeout(fallbackTimerId);
      clearTimeout(pollTimerId);
      controller?.abort();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fallbackCount]);

  return stats;
}
