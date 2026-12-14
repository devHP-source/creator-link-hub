import { useEffect, useState } from 'react';
import { fetchDiscordStatus, isNetworkError } from '../api/client.js';
import { DISCORD_STATUS, normalizeDiscordStatus } from '../config/discord.js';
import {
  API_ERROR_RETRY_MS,
  DISCORD_STATUS_REQUEST_TIMEOUT_MS,
  DISCORD_STATUS_RETRY_MS,
} from '../config/timing.js';

function isPageVisible() {
  return document.visibilityState === 'visible';
}

// 'loading' until the server answers once (retrying through a Render cold start, paused while the
// tab is hidden), then 'open' | 'full' | 'coming_soon'. The owner changes it rarely, so there is
// no polling.
export function useDiscordStatus() {
  const [status, setStatus] = useState(DISCORD_STATUS.loading);

  useEffect(() => {
    let isActive = true;
    let retryTimerId = null;
    let isRetryDue = false; // a retry came due while the tab was hidden
    let controller = null;

    function scheduleRetry(delayMs) {
      retryTimerId = setTimeout(() => {
        if (isPageVisible()) load();
        else isRetryDue = true;
      }, delayMs);
    }

    async function load() {
      controller = new AbortController();
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(DISCORD_STATUS_REQUEST_TIMEOUT_MS),
      ]);

      try {
        const data = await fetchDiscordStatus(signal);
        if (isActive) setStatus(normalizeDiscordStatus(data?.status));
      } catch (error) {
        if (!isActive) return;
        scheduleRetry(isNetworkError(error) ? DISCORD_STATUS_RETRY_MS : API_ERROR_RETRY_MS);
      }
    }

    function handleVisibilityChange() {
      if (isPageVisible() && isRetryDue) {
        isRetryDue = false;
        load();
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    load();

    return () => {
      isActive = false;
      clearTimeout(retryTimerId);
      controller?.abort();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return status;
}
