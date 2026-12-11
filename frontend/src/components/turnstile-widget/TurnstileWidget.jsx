import { useEffect, useLayoutEffect, useRef } from 'react';
import { loadTurnstile } from './load-turnstile.js';
import './TurnstileWidget.css';

const FLEXIBLE_MIN_WIDTH_PX = 300; // Turnstile's "flexible" size needs at least this width

// Explicitly rendered Cloudflare Turnstile widget (Managed mode is set on the sitekey).
// It is rendered again when language or resetKey change, and removed on unmount.
// onError receives a short reason: 'config', 'script', 'timeout' or a Turnstile error code.
export default function TurnstileWidget({
  siteKey,
  language,
  resetKey = 0,
  onToken,
  onError,
  onExpire,
}) {
  const containerRef = useRef(null);
  const callbacksRef = useRef({ onToken, onError, onExpire });

  // Latest callbacks without re-rendering the widget when their identity changes.
  useLayoutEffect(() => {
    callbacksRef.current = { onToken, onError, onExpire };
  });

  useEffect(() => {
    let isActive = true;
    let widgetId = null;
    const reportError = (reason) => callbacksRef.current.onError?.(reason);

    if (!siteKey) {
      reportError('config');
      return undefined;
    }

    loadTurnstile()
      .then((turnstile) => {
        const container = containerRef.current;
        if (!isActive || !container) return;

        const isNarrow = container.clientWidth < FLEXIBLE_MIN_WIDTH_PX;
        widgetId = turnstile.render(container, {
          sitekey: siteKey,
          theme: 'dark',
          language,
          size: isNarrow ? 'compact' : 'flexible',
          retry: 'never', // failures go to the modal's "Try Again", so the UI state stays truthful
          callback: (token) => callbacksRef.current.onToken?.(token),
          'error-callback': (code) => {
            reportError(String(code));
            return true; // handled: Turnstile does not throw to the console
          },
          'expired-callback': () => callbacksRef.current.onExpire?.(),
          'timeout-callback': () => reportError('timeout'),
        });
      })
      .catch(() => {
        if (isActive) reportError('script');
      });

    return () => {
      isActive = false;
      if (widgetId != null) window.turnstile?.remove(widgetId);
    };
  }, [siteKey, language, resetKey]);

  return <div ref={containerRef} className="turnstile-widget" />;
}
