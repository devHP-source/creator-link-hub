// Cloudflare requires loading api.js from its own origin (no self-hosting or proxying).
// It is the only third-party script on the site and loads on the first Discord modal open.
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let loadPromise = null;

export function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);

  loadPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error('Turnstile script loaded without the turnstile global'));
    };
    script.onerror = () => {
      script.remove();
      loadPromise = null; // lets "Try Again" load it again
      reject(new Error('Turnstile script failed to load'));
    };
    document.head.append(script);
  });

  return loadPromise;
}
