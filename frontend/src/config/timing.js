export const SKELETON_MIN_MS = 400; // Minimum time skeletons stay visible on first load, so the reveal never flashes.

// After the server answered with an error (e.g. 503), retry this slowly: the fast cadences below
// are only for network errors (Render cold start), so an outage never nears the rate limit.
export const API_ERROR_RETRY_MS = 60 * 1000;

export const YOUTUBE_POLL_MS = 60 * 1000; // live count refresh while the tab is visible
export const STATS_NO_COUNT_AFTER_MS = 8 * 1000; // show the "no count" state after this long without an answer
export const STATS_RETRY_MS = 5 * 1000; // retry cadence until the first answer (Render cold start)
export const STATS_REQUEST_TIMEOUT_MS = 10 * 1000;

export const DISCORD_STATUS_RETRY_MS = 5 * 1000; // retry cadence until the status first answers
export const DISCORD_STATUS_REQUEST_TIMEOUT_MS = 10 * 1000;
export const DISCORD_WAKING_HINT_MS = 3 * 1000; // verify still pending after this: "waking up" text
export const DISCORD_VERIFY_TIMEOUT_MS = 60 * 1000; // one attempt; covers a Render cold start
export const DISCORD_VERIFY_RETRY_MS = 5 * 1000; // pause between attempts while the server wakes
export const DISCORD_VERIFY_GIVE_UP_MS = 90 * 1000; // total time before showing the failed state
export const TURNSTILE_LOAD_TIMEOUT_MS = 15 * 1000; // script not ready by then: "Couldn't reach the server"

export const LATEST_VIDEO_FALLBACK_AFTER_MS = 8 * 1000; // show the channel link after this long without an answer
export const LATEST_VIDEO_RETRY_MS = 15 * 1000; // slower than the stats retry, to stay well under the server's rate limit
export const LATEST_VIDEO_REQUEST_TIMEOUT_MS = 10 * 1000;

export const NOTICE_EXIT_FALLBACK_MS = 1000; // unmount the agreement notice even if its exit animation never reports its end
