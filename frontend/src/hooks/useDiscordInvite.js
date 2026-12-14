import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, verifyDiscord } from '../api/client.js';
import {
  DISCORD_VERIFY_GIVE_UP_MS,
  DISCORD_VERIFY_RETRY_MS,
  DISCORD_VERIFY_TIMEOUT_MS,
  DISCORD_WAKING_HINT_MS,
} from '../config/timing.js';

export const INVITE_PHASE = Object.freeze({
  checking: 'checking',
  waking: 'waking',
  verified: 'verified',
  failed: 'failed',
});

// Why the flow failed; the modal maps each reason to a message.
export const FAILURE_REASON = Object.freeze({
  rejected: 'rejected',
  unavailable: 'unavailable',
  tooManyAttempts: 'tooManyAttempts',
});

const INVITE_HOSTS = ['discord.gg', 'discord.com', 'discordapp.com'];
const INITIAL_STATE = { phase: INVITE_PHASE.checking, failureReason: null, inviteUrl: null };

// Defense in depth: only an https Discord URL may become the Join link's href.
function isDiscordInviteUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && INVITE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

// Network errors, timeouts and 5xx mean the server is asleep or busy: the token was not
// spent yet, so the same token can be sent again.
function isRetryable(error) {
  if (error instanceof ApiError) return error.status >= 500;
  return error?.name === 'TypeError' || error?.name === 'TimeoutError';
}

function failureReasonFor(error) {
  if (error instanceof ApiError && error.status === 429) return FAILURE_REASON.tooManyAttempts;
  if (error instanceof ApiError && error.status < 500) return FAILURE_REASON.rejected;
  return FAILURE_REASON.unavailable;
}

// Resolves after ms, or as soon as signal aborts, so the caller's loop can end.
function wait(ms, signal) {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }
    const timerId = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timerId);
        resolve();
      },
      { once: true },
    );
  });
}

// Sends a Turnstile token to the server and walks the modal through
// checking → (waking) → verified | failed. The invite URL lives only in this state.
export function useDiscordInvite() {
  const [state, setState] = useState(INITIAL_STATE);
  const runRef = useRef(null);

  const cancelRun = useCallback(() => {
    runRef.current?.abort();
    runRef.current = null;
  }, []);

  useEffect(() => cancelRun, [cancelRun]);

  const verify = useCallback(
    async (token) => {
      cancelRun();
      const run = new AbortController();
      runRef.current = run;
      const startedAt = Date.now();
      setState(INITIAL_STATE);

      const wakingHintId = setTimeout(() => {
        if (!run.signal.aborted)
          setState((current) => ({ ...current, phase: INVITE_PHASE.waking }));
      }, DISCORD_WAKING_HINT_MS);

      try {
        while (!run.signal.aborted) {
          try {
            const signal = AbortSignal.any([
              run.signal,
              AbortSignal.timeout(DISCORD_VERIFY_TIMEOUT_MS),
            ]);
            const data = await verifyDiscord(token, signal);
            if (run.signal.aborted) return;

            if (!isDiscordInviteUrl(data?.inviteUrl)) {
              setState({
                ...INITIAL_STATE,
                phase: INVITE_PHASE.failed,
                failureReason: FAILURE_REASON.unavailable,
              });
              return;
            }
            setState({
              phase: INVITE_PHASE.verified,
              failureReason: null,
              inviteUrl: data.inviteUrl,
            });
            return;
          } catch (error) {
            if (run.signal.aborted) return;

            const elapsed = Date.now() - startedAt;
            if (
              !isRetryable(error) ||
              elapsed + DISCORD_VERIFY_RETRY_MS >= DISCORD_VERIFY_GIVE_UP_MS
            ) {
              setState({
                ...INITIAL_STATE,
                phase: INVITE_PHASE.failed,
                failureReason: failureReasonFor(error),
              });
              return;
            }
            setState((current) => ({ ...current, phase: INVITE_PHASE.waking }));
            await wait(DISCORD_VERIFY_RETRY_MS, run.signal);
          }
        }
      } finally {
        clearTimeout(wakingHintId);
      }
    },
    [cancelRun],
  );

  const fail = useCallback(
    (failureReason) => {
      cancelRun();
      setState({ ...INITIAL_STATE, phase: INVITE_PHASE.failed, failureReason });
    },
    [cancelRun],
  );

  const reset = useCallback(() => {
    cancelRun();
    setState(INITIAL_STATE);
  }, [cancelRun]);

  return { ...state, verify, fail, reset };
}
