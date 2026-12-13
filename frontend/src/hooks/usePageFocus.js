import { useCallback } from 'react';
import { useLocation } from 'react-router';

// Key of the last navigation that already moved focus. Module-level, so a heading that mounts
// later (after the skeletons, or on a resize between layouts) never steals focus a second time.
let lastFocusedKey = null;

// Callback ref for a page's main heading (give it tabIndex={-1}). After an in-app navigation it
// takes focus, so screen readers announce the new page and Tab starts from its top. The first
// page load keeps the browser's default ('default' is React Router's key for the initial entry).
export function usePageFocus() {
  const { key } = useLocation();

  return useCallback(
    (node) => {
      if (!node || key === 'default' || key === lastFocusedKey) return;
      lastFocusedKey = key;
      node.focus({ preventScroll: true });
    },
    [key],
  );
}
