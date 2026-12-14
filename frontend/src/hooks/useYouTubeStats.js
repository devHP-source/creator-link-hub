import { useEffect, useState } from 'react';
import { ApiError, fetchYouTubeStats, isNetworkError } from '../api/client.js';
import {
  API_ERROR_RETRY_MS,
  STATS_NO_COUNT_AFTER_MS,
  STATS_REQUEST_TIMEOUT_MS,
  STATS_RETRY_MS,
  YOUTUBE_POLL_MS,
} from '../config/timing.js';

export const STATS_STATUS = Object.freeze({
  off: 'off', // the visitor has not agreed to the Terms: nothing is requested
  loading: 'loading',
  live: 'live',
  unavailable: 'unavailable', // no usable value: the "no count" state
});

const OFF = { status: STATS_STATUS.off, subscriberCount: null, hidden: false };
const LOADING = { status: STATS_STATUS.loading, subscriberCount: null, hidden: false };
const UNAVAILABLE = { status: STATS_STATUS.unavailable, subscriberCount: null, hidden: false };

function isValidStats(data) {
  if (data?.hidden === true) return true;
  return Number.isFinite(data?.subscriberCount);
}

function isPageVisible() {
  return document.visibilityState === 'visible';
}

// isEnabled: false until the visitor agrees to the Terms; then 'loading' until the first answer,
// 'unavailable' after STATS_NO_COUNT_AFTER_MS without one (keeps retrying), 'live' once the server
// answers. An error status from the server (e.g. 503: nothing usable) drops a shown value and
// waits API_ERROR_RETRY_MS; a network error keeps it, as the server may only be restarting.
export function useYouTubeStats(isEnabled) {
  const [stats, setStats] = useState(LOADING);

  useEffect(() => {
    if (!isEnabled) return undefined;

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
          status: STATS_STATUS.live,
          subscriberCount: data.hidden ? null : data.subscriberCount,
          hidden: data.hidden === true,
        });
        scheduleNext(YOUTUBE_POLL_MS);
      } catch (error) {
        if (!isActive) return;
        if (error instanceof ApiError) {
          hasLiveValue = false;
          setStats(UNAVAILABLE);
        }
        if (!isNetworkError(error)) scheduleNext(API_ERROR_RETRY_MS);
        else scheduleNext(hasLiveValue ? YOUTUBE_POLL_MS : STATS_RETRY_MS);
      }
    }

    function handleVisibilityChange() {
      if (isPageVisible() && isPollDue) {
        isPollDue = false;
        load();
      }
    }

    const noCountTimerId = setTimeout(() => {
      setStats((current) => (current.status === STATS_STATUS.loading ? UNAVAILABLE : current));
    }, STATS_NO_COUNT_AFTER_MS);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    load();

    return () => {
      isActive = false;
      clearTimeout(noCountTimerId);
      clearTimeout(pollTimerId);
      controller?.abort();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isEnabled]);

  return isEnabled ? stats : OFF;
}
