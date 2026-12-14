import { TURNSTILE_LOAD_TIMEOUT_MS } from '../../config/timing.js';

// Cloudflare requires loading api.js from its own origin (no self-hosting or proxying).
// It is the only third-party script on the site and loads on the first Discord modal open.
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let loadPromise = null;

export function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);

  loadPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');

    // Every failure forgets this attempt, so "Try Again" loads the script again. The handlers
    // are detached, so a late load after a timeout cannot touch a newer attempt.
    function fail(message) {
      clearTimeout(timeoutId);
      script.onload = null;
      script.onerror = null;
      script.remove();
      loadPromise = null;
      reject(new Error(message));
    }

    const timeoutId = setTimeout(
      () => fail('Turnstile script did not load in time'),
      TURNSTILE_LOAD_TIMEOUT_MS,
    );

    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      if (!window.turnstile) {
        fail('Turnstile script loaded without the turnstile global');
        return;
      }
      clearTimeout(timeoutId);
      resolve(window.turnstile);
    };
    script.onerror = () => fail('Turnstile script failed to load');
    document.head.append(script);
  });

  return loadPromise;
}
