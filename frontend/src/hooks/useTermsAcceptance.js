import { useCallback, useState } from 'react';
import { site } from '../config/site.js';

export const TERMS_STORAGE_KEY = 'clh.terms';

// Storage can throw (blocked storage, some private modes): the page must still work.
function readAcceptedVersion() {
  try {
    return window.localStorage.getItem(TERMS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveAcceptedVersion(version) {
  try {
    window.localStorage.setItem(TERMS_STORAGE_KEY, version);
  } catch {
    // Not persisted: accepted for this page session only.
  }
}

// Agreement to the Terms and Privacy Policy, required before any YouTube API data is shown.
// Accepted when the stored value equals the current terms version. dismiss() ("Not Now") hides
// the notice in memory only, until the next page load.
export function useTermsAcceptance() {
  const [isAccepted, setIsAccepted] = useState(() => readAcceptedVersion() === site.termsVersion);
  const [isDismissed, setIsDismissed] = useState(false);

  const accept = useCallback(() => {
    saveAcceptedVersion(site.termsVersion);
    setIsAccepted(true);
  }, []);

  const dismiss = useCallback(() => setIsDismissed(true), []);

  return { isAccepted, isDismissed, accept, dismiss };
}
