import { useEffect, useState } from 'react';
import { fetchDiscordStatus } from '../api/client.js';
import { DISCORD_STATUS, normalizeDiscordStatus } from '../config/discord.js';
import { DISCORD_STATUS_REQUEST_TIMEOUT_MS, DISCORD_STATUS_RETRY_MS } from '../config/timing.js';

// 'loading' until the server answers once (retrying through a Render cold start),
// then 'open' | 'full' | 'coming_soon'. The owner changes it rarely, so there is no polling.
export function useDiscordStatus() {
  const [status, setStatus] = useState(DISCORD_STATUS.loading);

  useEffect(() => {
    let isActive = true;
    let retryTimerId = null;
    let controller = null;

    async function load() {
      controller = new AbortController();
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(DISCORD_STATUS_REQUEST_TIMEOUT_MS),
      ]);

      try {
        const data = await fetchDiscordStatus(signal);
        if (isActive) setStatus(normalizeDiscordStatus(data?.status));
      } catch {
        if (isActive) retryTimerId = setTimeout(load, DISCORD_STATUS_RETRY_MS);
      }
    }

    load();

    return () => {
      isActive = false;
      clearTimeout(retryTimerId);
      controller?.abort();
    };
  }, []);

  return status;
}
